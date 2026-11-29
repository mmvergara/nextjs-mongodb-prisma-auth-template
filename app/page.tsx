import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user;

  return (
    <main className="center-page">
      <section className="card">
        <div className="card-bar">
          <span />
          <span />
          <span />
          <p>/</p>
        </div>
        <div className="card-body">
          <h1>Home</h1>
          <p className="card-sub">Replace this page with your own.</p>
          <dl className="session">
            <div>
              <dt>Session</dt>
              <dd>
                <span className={user ? "dot dot-on" : "dot"} />
                {user ? "Signed in" : "Signed out"}
              </dd>
            </div>
            <div>
              <dt>User</dt>
              <dd>{user?.email ?? "none"}</dd>
            </div>
          </dl>
          {user ? (
            <div className="card-actions">
              <Link className="btn btn-primary" href="/dashboard">
                Dashboard
              </Link>
              <form action={signOutAction}>
                <SubmitButton
                  pendingText="Signing out..."
                  className="btn btn-ghost"
                >
                  Sign out
                </SubmitButton>
              </form>
            </div>
          ) : (
            <div className="card-actions">
              <Link className="btn btn-primary" href="/sign-up">
                Sign up
              </Link>
              <Link className="btn btn-ghost" href="/sign-in">
                Sign in
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
