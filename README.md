# Blogzibo
[The Digital Discovery Space](https://blogzibo.space/) · [Article library](https://blogzibo.space/articles/) · [RSS](https://blogzibo.space/rss.xml)

Static Astro magazine with Tailwind, Markdown/MDX, TypeScript, Pagefind and local fonts. No database or persistent server. Astro components and browser scripts handle all interactions.

## Run
Use Node 24 and npm. Run `npm install` for development or `npm ci` from the lock file. Run `npm run dev` to write, `npm run check` to validate types, then `npm run build` and `npm run preview`. Search requires the production index. Serve dist at the origin root.

## Editorial work
See [inventory](editorial/inventory.json), [report](editorial/report.json), [trend notes](editorial/research.md) and [audit](editorial/audit.json). The planning matrix groups ten angles per research topic. Treat each as an assignment candidate, check intent overlap, and replace broad titles with specific questions before writing. Do not commission invalid combinations. No search volume is inferred.

1. Run `npm run editor -- new 1` with an unused inventory ID. This creates an unpublished Markdown file. For a category use `npm run editor -- category maps "Maps"` and customize its collection and art in src/cats.json.
2. Write a unique example, test instructions, verify primary sources and rights, and add contextual related slugs. Keep filename, slug, inventory entry and canonical consistent. Only trusted authors may contribute MDX. It can execute code during a build. Review changes before merging, including imports and component code.
3. Set reviewed true and draft false after review. Use published or scheduled with ISO publication and modification dates. Build time determines eligibility in UTC. Never advance dates for cosmetic changes. Update inventory status at release. Run `npm run editor -- validate` or `npm run editor -- report`, then check and build. Audit runs after indexing and fails on missing pages, canonical mismatch, duplicate metadata, missing alt attributes or orphan pages. Inspect external references manually. Do not edit dist directly.
4. Check the homepage selections and topic clusters each batch. The organization byline avoids invented contributors. Each published article needs a unique cover. Replace the draft image before publication. The build checks for duplicate image content.

## Delivery
This repository already uses Git and main. For a new mirror use `git init -b main`, `git remote add origin YOUR_URL`, `git add .`, `git commit -m "Publish magazine"` and `git push -u origin main`. Check staged changes for private data first.

Hostinger should serve dist only. Use main, Node 24 and `npm ci && npm run check && npm run build` on a build-capable plan. The daily and push workflows build a verified artifact. If your hosting service supplies a protected POST build webhook, set HOSTINGER_DEPLOY_HOOK in GitHub Actions secrets. The webhook step is inactive until configured. Avoid an independent push trigger that skips checks. On static plans back up public_html, replace its contents with the verified dist files including .htaccess, purge cache and test /404.html and a missing path separately. The scheduled check alone does not publish to static hosting. Use the custom domain for search. Only the production domain is canonical.

## Ads and privacy
The verified publisher is identified in the layout and public/ads.txt. Keep .env private. Enable slots only after approval, legal review and deployment of a Google-certified consent provider where required. Update privacy, ad and cookie disclosures before launch. Set PUBLIC_ADSENSE, PUBLIC_ADS_ENABLED=true and real numeric slot IDs from .env.example. Slots remain off until the consent integration sets window.blogziboAdsConsent to true and dispatches a blogzibo-consent event after permission. Handle refusal and withdrawal in the CMP, including clearing permission and reloading on withdrawal. No provider, consent or ad impressions are simulated. Verify on staging without clicking ads.

