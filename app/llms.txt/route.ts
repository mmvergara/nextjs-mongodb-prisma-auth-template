import { repoFile, site } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text map of the project for AI assistants (llmstxt.org format).
// Google Search ignores it; other AI tools may read it.
export function GET() {
  const body = `# ${site.name}

> ${site.description}

This is a GitHub template repository: a Next.js 16 App Router project with email and password authentication from Better Auth, stored in MongoDB through Prisma 6. It is MIT licensed.

## Key facts

- Stack: Next.js 16, React 19, Better Auth 1.7, Prisma 6.19, MongoDB, zod 4, TypeScript 5
- Auth: email and password sign-up, sign-in and sign-out, passwords hashed with scrypt
- Protected routes: proxy.ts validates the session, and each protected page checks it again with auth.api.getSession()
- Database: MongoDB must run as a replica set (Atlas clusters already are); collections are user, session, account and verification
- Prisma 7 removed MongoDB support, so the template stays on Prisma 6

## Docs

- [Docs](${site.url}/docs): setup, environment variables, how it works, protected pages, plugins, deploying, troubleshooting, FAQ
- [README](${repoFile("README.md")}): setup, environment variables, how it works, FAQ
- [Auth config](${repoFile("lib/auth.ts")}): Better Auth with the Prisma adapter for MongoDB
- [Proxy](${repoFile("proxy.ts")}): redirects for signed-in and signed-out users
- [Prisma schema](${repoFile("prisma/schema.prisma")}): user, session, account and verification models

## Links

- [Live demo](${site.url}/)
- [Source code](${site.repo})
- [Use this template](${site.repo}/generate)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
