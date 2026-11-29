import * as z from "zod";

const email = z.email({
  error: (issue) =>
    issue.input === undefined ? "Email is required" : "Invalid email",
});

const password = z
  .string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters")
  .max(32, "Password must be at most 32 characters");

export const signInSchema = z.object({ email, password });
export type SignInValues = z.infer<typeof signInSchema>;

export const signUpSchema = z.object({
  email,
  password,
  username: z
    .string({ error: "Username is required" })
    .min(4, "Username must be at least 4 characters")
    .max(32, "Username must be at most 32 characters"),
});
export type SignUpValues = z.infer<typeof signUpSchema>;
