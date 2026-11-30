import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Só servidor (usa `node:fs`; nunca importe isto num Client Component).
 *
 * Confere se um arquivo dentro de `public/` existe antes de usá-lo — assim
 * um print que ainda não foi salvo vira uma arte gerada, não um ícone de
 * imagem quebrada. A checagem roda uma vez, no build.
 */
export function publicFileExists(publicPath: string | undefined): publicPath is string {
  if (!publicPath) return false;
  return existsSync(path.join(process.cwd(), "public", publicPath));
}

/**
 * Largura e altura (em pixels) de um JPEG ou PNG dentro de `public/`, lidas
 * do cabeçalho do arquivo — sem dependência extra. Serve para reservar o
 * espaço certo da imagem (sem "pulo" de layout) e para saber se o print é
 * alto o bastante para rolar dentro da janela.
 */
export function getImageSize(publicPath: string | undefined): { width: number; height: number } | null {
  if (!publicFileExists(publicPath)) return null;
  const data = readFileSync(path.join(process.cwd(), "public", publicPath));

  // PNG: assinatura de 8 bytes e o bloco IHDR logo em seguida.
  if (data.length > 24 && data.readUInt32BE(0) === 0x89504e47) {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }

  // JPEG: percorre os marcadores até um SOF (início do quadro), que guarda
  // as dimensões. Os outros blocos são pulados pelo tamanho declarado.
  if (data.length > 4 && data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < data.length) {
      if (data[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = data[offset + 1];
      if (marker === 0xff) {
        offset += 1; // byte de preenchimento antes do marcador
        continue;
      }
      const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) {
        return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
      }
      offset += 2 + data.readUInt16BE(offset + 2);
    }
  }
  return null;
}
