import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { site } from "@/lib/site";

const stack = [
  { name: "Next.js", version: "16", color: "#FAFAFA" },
  { name: "React", version: "19", color: "#149ECA" },
  { name: "Better Auth", version: "1.7", color: "#FAFAFA" },
  { name: "Prisma", version: "6", color: "#5A67D8" },
  { name: "MongoDB", version: "8", color: "#00ED64" },
  { name: "TypeScript", version: "5", color: "#3178C6" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#author` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${site.url}/#code`,
      name: site.name,
      description: site.description,
      url: `${site.url}/`,
      codeRepository: site.repo,
      programmingLanguage: ["TypeScript"],
      runtimePlatform: "Node.js 20.9+",
      license: "https://opensource.org/licenses/MIT",
      keywords: site.keywords.join(", "),
      author: { "@id": `${site.url}/#author` },
      image: `${site.url}/opengraph-image.png`,
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#author`,
      name: site.author.name,
      url: site.author.url,
      sameAs: [site.author.url, site.author.website],
    },
  ],
};

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <div>
          <h1>
            Next.js auth template with <em>Better Auth, Prisma and MongoDB</em>
          </h1>
          <p className="lead">
            Email and password sign-up, sign-in, sign-out and protected routes,
            already wired up. Clone it and start on your app.
          </p>
          <div className="ctas">
            <a className="btn btn-primary" href={`${site.repo}/generate`}>
              Use this template
            </a>
            <Link className="btn btn-ghost" href="/docs">
              Read the docs
            </Link>
          </div>
        </div>

        <aside className="card" aria-labelledby="demo-title">
          <div className="card-bar">
            <span />
            <span />
            <span />
            <p>live demo</p>
          </div>
          <div className="card-body">
            <h2 id="demo-title">Try the auth flow</h2>
            <p className="card-sub">
              This page runs the template. Use a throwaway email, not a real
              one.
            </p>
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
                  Open the protected page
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
                  Create a demo account
                </Link>
                <Link className="btn btn-ghost" href="/sign-in">
                  Sign in
                </Link>
                <p className="card-foot">
                  <Link className="link" href="/dashboard">
                    Visit the protected page signed out →
                  </Link>
                </p>
              </div>
            )}
          </div>
        </aside>
      </section>

      <ul className="stack" aria-label="Tech stack">
        {stack.map((s) => (
          <li key={s.name}>
            <i style={{ background: s.color }} />
            {s.name} <span>{s.version}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
