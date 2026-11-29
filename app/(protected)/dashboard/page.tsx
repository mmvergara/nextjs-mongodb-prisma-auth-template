import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

const DashboardPage = async () => {
  // The proxy already redirects signed-out users; checking here as well keeps
  // the page safe if the proxy matcher ever changes.
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  return (
    <main className="center-page">
      <section className="card">
        <div className="card-bar">
          <span />
          <span />
          <span />
          <p>/dashboard</p>
        </div>
        <div className="card-body">
          <h1>Protected page</h1>
          <p className="card-sub">
            Only signed-in users can see this. The session was checked by
            proxy.ts and again on this page.
          </p>
          <dl className="session">
            <div>
              <dt>Username</dt>
              <dd>{session.user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{session.user.email}</dd>
            </div>
          </dl>
          <div className="card-actions">
            <form action={signOutAction}>
              <SubmitButton
                pendingText="Signing out..."
                className="btn btn-ghost"
              >
                Sign out
              </SubmitButton>
            </form>
          </div>
          <p className="card-foot">
            <Link className="link" href="/">
              ← Back home
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;
