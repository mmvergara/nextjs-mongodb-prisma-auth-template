# AGENTS.md

## SEO assets

The landing page (`app/page.tsx`) and the docs (`app/docs/page.tsx`) are the deployed site's SEO surfaces. The docs page restates README facts in more depth; when setup steps, env vars, scripts or FAQ answers change, update both. Its text facts (name, URL, description, keywords, author) live once in `lib/site.ts`, which feeds the metadata, `robots.ts`, `sitemap.ts`, `llms.txt` and the JSON-LD. Edit facts there, never in a copy.

Images are rendered from HTML, not drawn by hand:

- `.github/assets/source/art.html` holds one board per image.
- `.github/assets/source/render.cjs` lists which board writes which file. That list is the map of every generated image.
- `.github/assets/source/shoot.cjs` re-takes the app screenshots the boards crop (`shots/`). Run it against a production build with a throwaway database, since it creates a demo account.

| Image                                                                                        | Depends on                                                                                                                |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `app/opengraph-image.png`, `app/twitter-image.png`                                           | Headline and stack chips in the `og` board, sign-up screenshot, logo                                                      |
| `.github/assets/hero.png`                                                                    | Sign-up page, dashboard, the home page's demo card (`.hero .card`)                                                        |
| `.github/assets/how-it-works.png`                                                            | The auth flow: `proxy.ts`, `getSession()`, `lib/auth.ts` settings (for example the 5-minute cookie cache), Prisma version |
| GitHub social preview (`~/Downloads/nextjs-mongodb-prisma-auth-template-social-preview.png`) | `social` board, sign-up screenshot, logo. The owner uploads it by hand in the repo settings                               |

Keep the `*-image.alt.txt` files and the `alt` text in `README.md` matching what each image shows.

### When a change makes an asset stale

Check the table above after any change to UI, copy, versions or auth behaviour.

- **Content changes**: if an image now shows something untrue or outdated, ask the user whether to regenerate it. Name the image and what went stale. Regenerate only after they say yes.
- **Logo changes** (anything in `public/brand/`): regenerate every logo-dependent asset in the same change, without asking. The boards and the site header load `public/brand/symbol-dark.svg` directly, so re-run `render.cjs`. Also update the standalone logo copies (`app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`, the `public/brand/` lockups and banners) to match. Then tell the user to re-upload the social preview.

Render with Playwright from the repo root:

```bash
PW=<path to the playwright package> node .github/assets/source/render.cjs
```
