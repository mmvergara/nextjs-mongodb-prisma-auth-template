"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { APIError } from "better-auth/api";
import { auth } from "./auth";
import {
  SignInValues,
  SignUpValues,
  signInSchema,
  signUpSchema,
} from "./form-schemas";

export const signInAction = async (signInValues: SignInValues) => {
  const parsed = signInSchema.safeParse(signInValues);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    await auth.api.signInEmail({
      body: parsed.data,
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof APIError) {
      if (error.body?.code === "INVALID_EMAIL_OR_PASSWORD") {
        return { error: "Invalid Credentials" };
      }
      return { error: error.message || "An error occurred" };
    }
    throw error;
  }
  redirect("/dashboard");
};

export const signUpAction = async (signUpValues: SignUpValues) => {
  const parsed = signUpSchema.safeParse(signUpValues);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { username, email, password } = parsed.data;
  try {
    // Better Auth signs the user in right after sign-up by default.
    await auth.api.signUpEmail({
      body: { name: username, email, password },
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof APIError) {
      if (error.body?.code?.startsWith("USER_ALREADY_EXISTS")) {
        return { error: "Email already exists" };
      }
      return { error: error.message || "An error occurred" };
    }
    throw error;
  }
  redirect("/dashboard");
};

export const signOutAction = async () => {
  await auth.api.signOut({ headers: await headers() });
  redirect("/");
};
