"use client";
import { SubmitButton } from "@/components/SubmitButton";
import { signInAction } from "@/lib/actions";
import Link from "next/link";

export default function SignInPage() {
  const handleFormSubmit = async (formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const res = await signInAction({ email, password });
    // On success the server action redirects, so only errors come back here.
    if (res?.error) alert(res.error);
  };

  return (
    <main className="center-page">
      <section className="card">
        <div className="card-bar">
          <span />
          <span />
          <span />
          <p>/sign-in</p>
        </div>
        <div className="card-body">
          <h1>Sign in</h1>
          <p className="card-sub">Welcome back. Sign in to your account.</p>
          <form className="auth-form" action={handleFormSubmit}>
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
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            <SubmitButton
              pendingText="Signing in..."
              className="btn btn-primary btn-block"
            >
              Sign in
            </SubmitButton>
          </form>
          <p className="card-foot">
            Don&apos;t have an account?{" "}
            <Link className="link" href="/sign-up">
              Sign up
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
