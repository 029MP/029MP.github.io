# MmDoo · Engineering portfolio

A bilingual field guide to Mohammad Pourghezel’s backend and infrastructure work. Persian is the default. English has its own shareable URLs. Both editions and all six localized case-study pages are rendered to HTML at build time.

**Production target** [029mp.github.io](https://029mp.github.io/) · **Profile** [029MP](https://github.com/029MP)

![Desktop homepage in Persian](docs/desktop.png)

<details>
<summary>Mobile homepage</summary>

![Mobile homepage in Persian](docs/mobile.png)

</details>

## Features

- Inspect six technologies on the isometric network diagram using a pointer, touch or a keyboard. The diagram uses SVG, CSS and local technology marks.
- Explore three project case studies drawn from the supplied profile. Each covers the problem, Mohammad’s responsibility, architecture and stack.
- Select a conceptual request flow in the infrastructure lab, inspect individual nodes and play or pause packet animation.
- Press Ctrl+K or Cmd+K to search navigation commands. Use the arrow keys and Enter to select one.
- The local terminal supports help, history, prefix completion, recall, neofetch and plain-text echo. Type help for the full list.
- View a cached public GitHub snapshot with timestamp, stars, followers, repositories, languages and available public events.

## Stack and architecture

React 19, Vite, strict TypeScript, Tailwind CSS v4, Motion, Lucide, i18next and react-i18next. Node.js runs the build and data jobs. GitHub Pages serves the resulting static files. The terminal interprets a fixed command list in the browser. Diagrams use SVG. The project cards adapt Uniquel Compact Card with original diagrams and localized metadata.

| Path                              | Responsibility                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| src/data/content.ts               | Profile, approved contacts, nullable résumé, technical categories and case studies |
| src/data/lab.ts                   | Conceptual node descriptions, placement and connections                            |
| src/data/commands.ts              | Pure terminal command interpreter                                                  |
| src/App.tsx                       | Navigation, home sections and project detail layout                                |
| src/components                    | Topology, case card, palette, lab, terminal and GitHub presentation                |
| src/i18n.ts                       | Per-language i18next instance for client and server rendering                      |
| src/render.tsx, scripts/pages.mjs | Static localized HTML, social metadata, canonical URLs, sitemap and 404            |
| src/styles/main.css, DESIGN.md    | Runtime tokens, visual identity and interaction conventions                        |
| public/art, public/fonts/licenses | Original illustrations, social preview, technology marks and font notices          |
| public/data/github.json           | Public GitHub snapshot                                                             |
| scripts/github.mjs                | Atomic refresh from GitHub REST                                                    |
| tests                             | Vitest unit tests and Playwright browser coverage                                  |
| .github/workflows                 | CI, Pages deployment and daily data refresh                                        |

## Run locally

Use Node.js 24 and npm. From the project directory run:

```sh
npm ci
npm run dev
```

For a production preview with prerendered routes and social metadata:

```sh
npm run build
npm run preview
```

## Editing content

Edit the paired Persian and English entries in **src/data/content.ts**. The project slug determines each public URL. Add only approved social links to the social array. A résumé URL should point to an existing file under public. The interface omits empty fields. Keep any profile README edits consistent with these records.

Navigation text comes from i18next. The content model binds longer technical copy in both languages to one project or node. Persian uses RTL layout with isolated LTR code, handles and diagrams. Switching languages on a case study preserves the project. Explicit localized paths override a saved preference. The root uses the saved preference and defaults to Persian.

## Design and assets

The shared visual signature is an isometric server rack with inspectable ports. Read [DESIGN.md](DESIGN.md) before changing the palette, typography or layout. Original project illustrations in public/art are conceptual. The four Fontsource packages supply self-hosted WOFF2 fonts with license notices in public/fonts/licenses. The technology marks derive from Simple Icons and remain subject to the respective brand guidelines. The artwork generator for the featured project cover is scripts/art.py.

## Quality checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Set CHROMIUM_PATH if using an existing Chromium executable. The browser suite starts a preview server. To regenerate documentation images, run a production preview on port 4173 and run `node scripts/screenshots.mjs` in another terminal. An audit can be reproduced against the preview with `npx lighthouse http://localhost:4173/ --only-categories=performance,accessibility,best-practices,seo`.

## GitHub data and deployment

Run `npm run data` for a local refresh. The fetcher uses public account and repository endpoints, excludes private repositories and ranks languages by GitHub’s byte counts over owned non-fork repositories. It retains the last complete snapshot on API failure, including rate limits. Visitors read the JSON from the same site. Avatar imagery is loaded from GitHub. Activity lists contain only available public events. The updated date is the snapshot time.

Select **GitHub Actions** as the Pages source in the public 029MP/029MP.github.io repository. A push to main runs formatting, lint, types, unit tests, security audit, build and browser checks before the artifact is uploaded and deployed. Pull requests run CI. The refresh workflow runs daily at 04:19 UTC or manually. It commits only the new JSON and explicitly calls the deployment workflow with the refreshed revision. The deploy job needs pages:write and id-token:write. No personal access token is needed. Check the Publish portfolio workflow and its github-pages environment URL to verify a live release.

## Limitations

The source profile supplies no résumé, portrait or LinkedIn URL. Email, Telegram and GitHub are listed under Contact. Private project repositories and unverified demos have no outbound links. GitHub’s contribution calendar is available on the profile. The site has no field telemetry for INP. Lighthouse scores apply to the measured local production build.

Original software is available under the MIT License. See [LICENSE](LICENSE) and [LICENSE-SCOPE.md](LICENSE-SCOPE.md) for scope. Font notices accompany the bundled fonts.

### Branch-based Pages publishing

The checked-in HTML, fonts and hashed assets at the repository root are a complete static release. GitHub's built-in branch publisher can serve this release while the account's custom Actions runners are unavailable. The editable HTML template is web/index.html. Update the source and regenerate the snapshot before pushing to main in this mode:

```sh
npm run pages:snapshot
```

The script records generated paths in scripts/pages-snapshot.json so it can remove superseded assets on the next release. When custom Actions are available, select GitHub Actions in Pages settings to use the gated build and daily refresh pipeline. A source-only edit on the branch publisher requires regenerating the snapshot.
