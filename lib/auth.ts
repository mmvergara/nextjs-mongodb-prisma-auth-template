import { betterAuth } from "better-auth/minimal";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import prisma from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "mongodb" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 32,
  },
  session: {
    // Keep a short-lived signed copy of the session in a cookie so most
    // requests skip the database lookup.
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  // nextCookies must stay the last plugin so cookies set inside server actions are sent.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
