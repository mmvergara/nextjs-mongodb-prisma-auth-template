"use client";
import { signUpSchema } from "@/lib/form-schemas";
import { SubmitButton } from "@/components/SubmitButton";
import { signUpAction } from "@/lib/actions";
import Link from "next/link";

export default function SignUpPage() {
  const handleFormSubmit = async (formData: FormData) => {
    const formValues = {
      username: formData.get("username") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    const { error } = await signUpSchema.safeParseAsync(formValues);
    if (error) {
      alert(error.issues[0].message);
      return;
    }

    const res = await signUpAction(formValues);
    if (res?.error) {
      alert(res.error);
    }
  };

  return (
    <main className="center-page">
      <section className="card">
        <div className="card-bar">
          <span />
          <span />
          <span />
          <p>/sign-up</p>
        </div>
        <div className="card-body">
          <h1>Create an account</h1>
          <p className="card-sub">
            Demo app, please don&apos;t use your real email or password.
          </p>
          <form className="auth-form" action={handleFormSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="ada_lovelace"
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="8 to 32 characters"
              />
            </div>
            <SubmitButton
              pendingText="Creating account..."
              className="btn btn-primary btn-block"
            >
              Create account
            </SubmitButton>
          </form>
          <p className="card-foot">
            Already have an account?{" "}
            <Link className="link" href="/sign-in">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
