// Single source for the facts the landing page, metadata, sitemap, robots.txt,
// llms.txt and JSON-LD repeat. Change them here so they never disagree.

function resolveSiteUrl() {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;
  // Set automatically on Vercel, so canonical URLs work before BETTER_AUTH_URL is configured.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl().replace(/\/$/, ""),
  name: "Next.js MongoDB Prisma Auth Template",
  shortName: "nextjs-mongodb-prisma-auth-template",
  title: "Next.js Auth Template with Better Auth, Prisma & MongoDB",
  description:
    "Free, open-source Next.js 16 auth starter with Better Auth, Prisma 6 and MongoDB. Sign-up, sign-in, sign-out and protected routes work out of the box.",
  repo: "https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template",
  author: {
    name: "mmvergara",
    url: "https://github.com/mmvergara",
    website: "https://markvergara.dev/",
    x: "@itscrownie",
  },
  license: "MIT",
  keywords: [
    "Next.js authentication template",
    "Next.js MongoDB auth",
    "Better Auth MongoDB",
    "Better Auth Prisma",
    "Prisma MongoDB authentication",
    "Next.js 16 starter",
    "Next.js auth boilerplate",
    "email and password authentication",
    "protected routes Next.js",
  ],
};

export const repoFile = (path: string) => `${site.repo}/blob/master/${path}`;
