<div align="center">

<img src="./public/brand/symbol-dark.svg" width="120" alt="Next.js MongoDB Prisma Auth Template logo" />

# Next.js MongoDB Prisma Auth Template

**A Next.js 16 authentication starter with Better Auth, Prisma and MongoDB.**<br />
Sign-up, sign-in, sign-out and protected routes already work when you clone it, so you can start on your actual app.

[![Use this template](https://img.shields.io/badge/use%20this-template-00ED64?logo=github&logoColor=white)](https://github.com/new?template_name=nextjs-mongodb-prisma-auth-template&template_owner=mmvergara)
[![Live demo](https://img.shields.io/badge/live-demo-5A67D8?logo=vercel&logoColor=white)](https://nextjs-mongodb-prisma-auth-template.vercel.app)
[![License: MIT](https://img.shields.io/github/license/mmvergara/nextjs-mongodb-prisma-auth-template?color=00ED64)](./LICENSE.MD)
[![Stars](https://img.shields.io/github/stars/mmvergara/nextjs-mongodb-prisma-auth-template?style=flat&color=00ED64)](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/mmvergara/nextjs-mongodb-prisma-auth-template?color=00ED64)](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template/commits)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Better Auth](https://img.shields.io/badge/Better%20Auth-1.7-000000?logo=betterauth&logoColor=white)
![Prisma 6](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

<a href="https://nextjs-mongodb-prisma-auth-template.vercel.app"><img src="./.github/assets/hero.png" width="840" alt="Three screenshots of the template: the sign-up form, the protected dashboard showing the signed-in username and email, and the live demo card on the home page showing an active session" /></a>

[Quick start](#quick-start) · [Features](#features) · [How it works](#how-it-works) · [FAQ](#faq)

</div>

---

> [!NOTE]
> The `master` branch is trimmed down to the template itself: the auth code, a plain home page and placeholder metadata, so your copy has nothing to delete. The landing page, docs and SEO behind the live demo live on the [`site`](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template/tree/site) branch.

## Features

- **Email and password auth** with [Better Auth](https://better-auth.com): sign-up, sign-in and sign-out, with passwords hashed using scrypt.
- **Protected routes** at two layers: `proxy.ts` redirects signed-out visitors, and each protected page checks the session again on the server.

## Quick start

Requires **Node.js 20.9+** and a MongoDB database running as a replica set. A free [Atlas](https://www.mongodb.com/atlas) cluster works as is.

```bash
# 1. Create your copy (or click "Use this template" above)
npx degit mmvergara/nextjs-mongodb-prisma-auth-template my-app
cd my-app

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
npx auth secret            # paste the output into BETTER_AUTH_SECRET

# 4. Create the collections and indexes
npx prisma db push

# 5. Run it
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), create an account, and visit the protected page.

### Environment variables

```env
DATABASE_URL="mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/myapp"
BETTER_AUTH_SECRET="generate-with-npx-auth-secret"
BETTER_AUTH_URL=http://localhost:3000
```

## How it works

<img src="./.github/assets/how-it-works.png" width="840" alt="Diagram: the browser sends the session cookie, proxy.ts validates it, the page calls getSession again, Better Auth in lib/auth.ts handles sessions and hashing, and Prisma stores everything in MongoDB" />

| File                             | Role                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `lib/auth.ts`                    | Better Auth config: Prisma adapter (`mongodb` provider), email/password, cookie cache        |
| `app/api/auth/[...all]/route.ts` | Mounts Better Auth's HTTP API at `/api/auth/*`                                               |
| `lib/actions.ts`                 | Sign-in, sign-up and sign-out server actions                                                 |
| `lib/form-schemas.ts`            | zod schemas used by the forms and the server actions                                         |
| `proxy.ts`                       | Redirects signed-out users away from private pages, and signed-in users away from auth pages |
| `routes.ts`                      | Lists which routes are public and which are auth pages                                       |
| `app/(protected)/dashboard`      | Example protected page that reads the current user                                           |
| `prisma/schema.prisma`           | `user`, `session`, `account` and `verification` models, generated by the Better Auth CLI     |
| `app/page.tsx`                   | Landing page with a live session demo. Replace it with your own home page                    |
| `lib/site.ts`                    | Site name, URL and description used by the metadata, sitemap, robots.txt and JSON-LD         |

### Add a protected page

Create it anywhere under `app/`. Any route not listed in `publicRoutes` in `routes.ts` is protected by `proxy.ts`. For defence in depth, check the session in the page too:

```tsx
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  return <p>Hello, {session.user.name}</p>;
}
```

### Add social login, 2FA or other plugins

Better Auth adds features through config. After changing `lib/auth.ts`, regenerate the schema and push it:

```bash
npx auth@latest generate   # updates prisma/schema.prisma
npx prisma db push
```

Keep `nextCookies()` as the **last** plugin in the list, so cookies set inside server actions reach the browser.

## Scripts

| Command              | What it does                                        |
| -------------------- | --------------------------------------------------- |
| `npm run dev`        | Start the dev server with Turbopack                 |
| `npm run build`      | Generate the Prisma client and build for production |
| `npm start`          | Serve the production build                          |
| `npm run lint`       | Lint with ESLint and `eslint-config-next`           |
| `npx prisma db push` | Sync collections and indexes with the schema        |
| `npx prisma studio`  | Browse your data in the browser                     |

## Deploy

The template runs anywhere Next.js does. On [Vercel](https://vercel.com/new), import the repository and set `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` (your production URL). If you use Atlas, allow your host's IP addresses in **Network Access**.

## FAQ

<details>
<summary><b>How do I add authentication to a Next.js app with MongoDB?</b></summary>

Start from this template, or copy `lib/auth.ts`, the `app/api/auth/[...all]` route and `prisma/schema.prisma` into your app. Better Auth's Prisma adapter with `provider: "mongodb"` stores users, sessions and accounts in MongoDB, and `auth.api.getSession()` reads the current user anywhere on the server.

</details>

<details>
<summary><b>Why Prisma 6 and not Prisma 7?</b></summary>

Prisma 7 dropped the MongoDB connector, so MongoDB projects stay on Prisma 6, which is still maintained. Prisma 6.19 is also the version Prisma's own MongoDB quickstart uses.

</details>

<details>
<summary><b>Why does MongoDB need to be a replica set?</b></summary>

Prisma uses transactions for writes on MongoDB, and MongoDB only supports transactions on replica sets. Atlas clusters are replica sets already. For a local database, start `mongod` with `--replSet`.

</details>

<details>
<summary><b>I'm coming from NextAuth (Auth.js). What changes?</b></summary>

Better Auth replaces NextAuth's config, route and adapter. Passwords are stored on the `account` collection, collections are named `user`, `session`, `account` and `verification`, and sessions come from `auth.api.getSession()` instead of `auth()`. Existing NextAuth users with bcrypt hashes won't sign in until they reset or recreate their password.

</details>

<details>
<summary><b>Where do I change the password rules?</b></summary>

In two places that should agree: `emailAndPassword.minPasswordLength` / `maxPasswordLength` in `lib/auth.ts`, and the zod `password` schema in `lib/form-schemas.ts`.

</details>

## More starter templates

- [React Supabase Auth Template](https://github.com/mmvergara/react-supabase-auth-template)
- [React Supabase ShadCN Auth Template](https://github.com/mmvergara/react-supabase-shadcn-auth-template)
- [Next.js Discord Bot Template](https://github.com/mmvergara/nextjs-discord-bot-boilerplate)
- [React Firebase Auth Template](https://github.com/mmvergara/react-firebase-auth-template)
- [Golang Postgres Auth Template](https://github.com/mmvergara/golang-postgresql-auth-template)
- [Vue Supabase Auth Template](https://github.com/mmvergara/vue-supabase-auth-starter-template)
- [Remix Drizzle Auth Template](https://github.com/mmvergara/remix-drizzle-auth-template)

## License

Released under the [MIT License](./LICENSE.MD). If this template saved you an afternoon, a ⭐ helps other people find it.
