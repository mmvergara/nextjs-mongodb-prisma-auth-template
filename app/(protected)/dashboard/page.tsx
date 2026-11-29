import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";

const DashboardPage = async () => {
  // The proxy already redirects signed-out users; checking here as well keeps
  // the page safe if the proxy matcher ever changes.
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  return (
    <main>
      <Link className="home-link" href="/">
        ◄ Home
      </Link>
      <section className="main-container">
        <h1 className="header-text">This is a Protected Page</h1>
        <p>Username : {session.user.name}</p>
        <p>Email : {session.user.email}</p>
      </section>
    </main>
  );
};

export default DashboardPage;
