import { cacheLife } from "next/cache";

/**
 * Estatísticas reais do GitHub, buscadas da API pública. Com Cache
 * Components, o resultado fica guardado por algumas horas (`use cache` +
 * `cacheLife`) e a página continua estática.
 *
 * Sem token, a API do GitHub aceita 60 requisições por hora por IP — e os
 * servidores de build são compartilhados, então o limite às vezes estoura.
 * Se quiser garantir, crie um token só de leitura e salve na Vercel como
 * GITHUB_TOKEN. Se a API falhar, devolve `null` e o card simplesmente não
 * aparece, sem quebrar a página.
 */

export type GithubStats = {
  username: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  memberSince: number;
  totalStars: number;
  languages: { name: string; percent: number }[];
};

type GithubRepo = {
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived?: boolean;
};

export async function getGithubStats(username: string): Promise<GithubStats | null> {
  "use cache";
  cacheLife("hours");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers, signal: AbortSignal.timeout(8000) }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, { headers, signal: AbortSignal.timeout(8000) }),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;

    const user = await userRes.json();
    const repos: unknown = await reposRes.json();
    if (!Array.isArray(repos)) return null;

    const own = (repos as GithubRepo[]).filter((repo) => !repo.fork);
    const counts = new Map<string, number>();
    for (const repo of own) {
      if (repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
    const languages = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, percent: total ? Math.round((count / total) * 100) : 0 }));

    return {
      username,
      avatarUrl: String(user.avatar_url ?? ""),
      publicRepos: Number(user.public_repos ?? own.length),
      followers: Number(user.followers ?? 0),
      memberSince: new Date(user.created_at).getFullYear(),
      totalStars: own.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0),
      languages,
    };
  } catch {
    return null;
  }
}

/** Usuário do GitHub a partir do link em `socialLinks`. */
export function githubUsername(href: string | undefined) {
  return href?.match(/github\.com\/([^/?#]+)/)?.[1] ?? null;
}
