# SevaSetu

हर जरूरी ऑनलाइन सेवा, अब एक ही जगह।

A bilingual Next.js directory for Indian central and Uttar Pradesh services. The catalogue contains 180 entries in 20 categories. Applications, ID checks and payments happen off-site.

**Review build.** See LINK-REVIEW.md and link-validation.csv before enabling public access. Several portals blocked access or could only be reviewed at the landing page. The portal for property registration is linked at its HTTPS department menu because a deeper application path redirected to HTTP. Do not follow insecure redirects. No public deployment or admin account is included.

## Local development

Use Node.js 24 and npm. From the extracted project directory run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows, run the same commands in PowerShell. Copy .env.example to .env.local if configuring a contact address or a different canonical URL. Public environment values are visible in the browser. Never put secrets in them.

## Production and tests

```sh
npm run build
npm start -- -H 127.0.0.1 -p 3001
```

Open http://127.0.0.1:3001. In a second shell, set CHROME_PATH to a local Chromium or Chrome executable if /usr/bin/chromium is unavailable. The test launches an isolated browser for the local app. In PowerShell use `$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"`.

```sh
npm test
node scripts/routes.mjs
npx lighthouse http://127.0.0.1:3001/ --output html --output-path ./audit.html
```

The browser suite checks viewport widths, category rendering, keyboard navigation, bilingual search, saved IDs, theme interaction and filters. The route test requests each sitemap entry and an invalid path. See TESTS.md for results. The link checker is separate and requires network access.

## Vercel

1. Review all pending destinations, service modes and content. Supply a monitored contact address. Replace generic instructions where necessary and confirm the public domain.
2. Commit the extracted project including package-lock.json to your Git repository. Keep .env.local, .next and node_modules out of source control.
3. Import the repository in Vercel, select the directory containing package.json and choose Next.js. Use Node 24. Keep the npm run build script and default Next.js output.
4. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a trailing slash and NEXT_PUBLIC_CONTACT_EMAIL to the public support mailbox. Rebuild after any change. With no email the report tool copies a report or opens an unaddressed draft. It never silently sends reports.
5. Review a protected preview before public release. Check the sitemap, canonical tags, language switch, domain warnings, mobile search and report email. Promote only after outstanding manual checks.

## Project map

- app/[[...path]]/page.tsx generates the home, action, information, category and service routes, metadata and breadcrumb schema.
- app/layout.tsx loads local fonts. app/style.css holds theme, layout and mobile rules. app/icon.svg and public/ contain the original vector assets.
- app/sitemap.ts and app/robots.ts expose the search engine endpoints. app/loading.tsx, error.tsx and not-found.tsx handle exceptional states.
- components/Directory.tsx contains the client directory, search, category lists, bookmarks, detail views, filters and navigation. components/ui/button.tsx is a local shadcn-style Radix and CVA button.
- data/categories.json has slug, English, Hindi and search aliases. data/entries.json stores service ID, zero-based category index, English title, Hindi title and action codes. data/sources.json maps each ID to a portal, department, menu guidance, evidence and optional related resources. data/index.ts builds the typed records and indexes.
- scripts/check.mjs performs sequential public URL checks. scripts/test.mjs and scripts/routes.mjs run local tests. .github/workflows/links.yml provides a weekly or manual GitHub Actions review.
- next.config.mjs, tsconfig.json, postcss.config.mjs, package.json and package-lock.json configure the build.

## Maintenance and privacy

Keep service IDs stable. Add matching entry and source records, then update the classification rules and popular IDs in data/index.ts. Action codes a, s, d, v, g, f, u, r, p, c, l and i represent application, status, download, verification, scheme, centre, correction, registration, payment, complaint, lookup and information. Audience, state and mode filters are discovery aids. They do not determine eligibility. The offline filter has no confirmed offline-only records. Many detail pages have only general guidance. Menu terms may remain in the language used by the official site. Source-backed document lists are included for UP income, caste and domicile certificates. Unknown fields direct users to the authority.

Run `npm run check` to write link-check.json. The script follows approved HTTPS hosts only, spaces out calls per host, avoids parallel requests, records redirects without transient parameters and never updates editorial verification. Review the result manually alongside official notices. The weekly workflow uploads a check artifact when enabled in GitHub. The shipped report is a dated snapshot of the initial public GET and editorial checks.

Storage keys prefixed setu- contain language, theme and IDs only. Search by service name, since the results URL can include the search term. On shared computers clear history from Saved and clear browser site data after use. No database, analytics, application form, credential handling or authenticated admin interface is bundled.
