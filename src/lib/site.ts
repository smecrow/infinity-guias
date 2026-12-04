const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = new URL(
  configuredUrl ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
);

export const publicRoutes = [
  "/",
  "/contato",
  "/tutoriais/minhainfinitygo",
  "/tutoriais/ittv-plus",
  "/tutoriais/ittv-plus/criacao",
  "/tutoriais/speedtest",
  "/tutoriais/watchtv",
  "/tutoriais/clube-infinitygo",
  "/tutoriais/mediquo",
] as const;
