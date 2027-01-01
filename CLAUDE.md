# Seniors of NJ, working notes

Live site is published by Netlify from the `site/` folder on every push to `main`. No build runs on Netlify.

## How to make a change
1. Edit the source in `src/`: `index.html` holds all design and page templates; `content/*.json` holds the guides, counties, key dates, glossary and directory; `img/` holds photos (`img/sm/` are 640px copies).
2. Run `scripts/build.sh` to regenerate `site/` (it pre-renders every page with Playwright, writes sitemap.xml, robots.txt, 404.html, favicon). Set `DOMAIN=https://...` if the domain is not seniorsofnj.com.
3. Check pages at phone width, then commit both `src/` and `site/` and push to `main`.

## Owner's rules
- No em or en dashes in site copy. Copy should sound human.
- Nav: Home first, then topics. Only one header button, "Activities at Home" (homehappenings.com), hidden until launch and labeled "Ad" after. No Care Management button in the header; Connections Care Management (https://www.caremanagementconnect.net, Lisa Kolton, the owner's mother) is listed first (no Featured tag) on the Find care help pages (/find-help/, data in src/content/pros.json). Sabin Elder Care Solutions (Wendy Sabin, LCSW, Upper Montclair) is pinned second (pin:true in pros.json, owner's request Nov 27 2026) and has a short section in geriatric-care-manager-nj after Connections.
- New pages: town guides (/town/<slug>/, src/content/towns.json; they show a labeled Home Happenings ad only when HH_LIVE) and Spanish guides (/es/<slug>/, src/content/es.json, each with an "en" slug; English guides show a "Leer en español" link).
- Images: square or horizontal crops only, never tall vertical.
- Share thumbnails: every page gets its own 1200x630 card (logo, page headline, page photo) made by scripts/og_cards.js during the build and cached in src/img/og/p (manifest.json). Commit them. The home card uses the couple-walking photo and no subline.
- Mobile: nothing may ever scroll sideways. Filter buttons wrap (short labels on phones), fact tables stack into cards on phones. After layout changes, check every sitemap page at 360px and 390px for horizontal overflow.
- Find care help: Connections Care Management stays first (featured:true is only a sort key) but shows no Featured tag and is not named in the page disclaimer. Only add providers whose name, phone and site were confirmed on their own site or a government site.
- Email signup (owner's request, Nov 30 2026): one small signup in the footer of every page, plus a signup card on about 1 in 7 English guides (suPick(slug) in src/index.html), placed before "Keep reading". Copy: "Join our list for updates for seniors in New Jersey." and "No spam. Unsubscribe anytime." Never promise a schedule (no "weekly"). Submissions go to Netlify Forms (form name newsletter). The old big newsletter() band stays off. Do not ask readers for corrections.
- Every figure in a guide needs an official source and an updated date.

- Sister site Seniors of NY (seniorsofny.com, repo areznik17/seniorsofny): linked in the footer (owner's request, Nov 25 2026) and from a few guides where it truly helps a family with a parent in New York (long-distance-caregiving-nj, nj-retirement-income-tax). Keep it to a few contextual links, not every page.

## Home Happenings is ad-only (owner's rule, Nov 15 2026)
- Seniors of NJ and Home Happenings have the same owner. Anything about Home Happenings must be a clearly labeled paid ad, never editorial. Guides must never mention or recommend Home Happenings in their own text, sources or directory lists.
- Until launch (HH_LIVE=false) nothing about Home Happenings shows anywhere: no header button, no home band, no town or county promos, no ad cards, no about-page note, and the /article/home-happenings/ page is not built (scripts/build_static.js drops it, the app returns 404).
- At launch (HH_LIVE=true) every placement shows an "Ad" label and the line "Paid ad. Home Happenings and Seniors of NJ have the same owner." (HH_DISC), links use rel="sponsored noopener", the /article/home-happenings/ page shows an Advertisement notice, has no Article/FAQ schema, and stays out of hub lists, search and llms.txt.
- IndexNow: .github/workflows/indexnow.yml pings Bing with changed pages on every push to main (key file src/30145353311c28f9f3a95cf4b15c5dca.txt).

## Footer Home Happenings link (owner's request, Dec 2 2026)
- The footer "Find" list always shows a "Home Happenings" link, even while HH_LIVE=false. It has `data-hh-keep`, rel="sponsored noopener" and utm_source=seniorsofnj&utm_medium=referral&utm_campaign=footer, and hhGate() skips it. No "Ad" label or disclaimer on it (owner, Nov 20: ads should look like ads by design, no disclaimer line). Every other Home Happenings placement still waits for HH_LIVE.

## Home Happenings launch checklist (do this when the owner says Home Happenings is live)
- In `src/index.html` set `HH_LIVE=true`. That turns on every homehappenings.com link (the "Activities at Home" header button, hidden until then) and shows the Home Happenings promo on county pages listed in `HH_COUNTIES` (currently Essex and Passaic).
- HH_LIVE also turns on the Home Happenings ad cards (hhAd in src/index.html): one inside each guide after the third section plus a desktop sidebar card (not on Benefits or Housing guides, scams, elder abuse or estate planning, or Spanish pages), a band on the home page, on the Living Well, Things to Do and Caregiving topic pages, and at the end of the Find care help list. Update HH_AREA if the service area changes.
- Lead tracking: with HH_LIVE on, hhTag() adds utm_source=seniorsofnj, utm_medium=referral, utm_campaign=<page type>, utm_content=<placement> and utm_term=<page slug> to every homehappenings.com link. Home Happenings must keep those parameters through booking (store first-touch UTM on the booking) to count leads.
- Add any newly served counties to `HH_COUNTIES`, but never add Home Happenings mentions to guide text; use the labeled ad placements only.
- Rebuild with `scripts/build.sh`, check pages, push to `main`.

## Time-sensitive updates (weekly scheduled task does this)
- The home page "spotlight" card comes from `spotlight` in `src/content/extras.json`; the first item whose `until` date hasn't passed is shown. Keep at least two future items in the list.
- Watch for: 2027 Medicare Part B premium and deductible (CMS, usually mid November), Stay NJ/ANCHOR/Senior Freeze dates and payment news (NJ Treasury), LIHEAP and Lifeline season dates (NJ DCA), new PAAD/Senior Gold and HAAAD hearing aid income limits (January), VA pension rates and net worth limit (December 1, veterans guide), Social Security and SSI figures, county golf fees (spring), and dates in `extras.json` key dates. Update every guide that mentions a changed figure and its `updated` date; cite the official source.
- Validate JSON, no em or en dashes, rebuild, check structured data parses, commit and push.

## Home Happenings ads live (owner, Dec 3 2026)
- HH_LIVE=true. Ads run on about 75% of pages (owner, Dec 3: 75% max). Also a horizontal end-of-guide banner (hhBanner, HH_BN) on about two thirds of eligible guides and every Housing guide. No knitting ad (not an HH activity). Ads cover meal prep, Life Story Films, tech help, trainers, music, art and games. Earlier placements: guides (inline card or slim dark-green strip, plus desktop sidebar card), home band, topic pages, Find care help, and county and town promos for Essex and Passaic plus the next-door counties in HH_NEAR (Bergen, Union, Morris, Hudson, Sussex), which say "Right next door".
- Owner's call: no "Ad" label or disclaimer line on the ads; they should look like ads by design (white or green cards with the official Home Happenings circle logo, HH_LOGO, never redrawn). Links keep rel="sponsored noopener". The About page still says Aaron owns Home Happenings and its promotions are ads.
- All ads link to the Home Happenings home page. Tracking: every ad link gets utm_source=seniorsofnj&utm_medium=display&utm_campaign=sonj_ads&utm_content=<placement>&utm_term=<page path>; the footer link keeps its own utm_campaign=footer (utm_medium=referral). Other sister sites only get a footer link, no ads.

## Ad density and photo crops (owner, Dec 3 2026)
- Hub guide grids (Living Well, Caregiving, Health, Things to Do; not Benefits or Housing) get a wide Home Happenings ad row every 12 cards on desktop (max 3) and every 6 cards on phones (extra rows have class gad-m, hidden at 561px and up). Creatives rotate (cook, film, fit, tech, piano, paint) so neighbors differ.
- Guides with 7 or more sections get a second in-body ad before the 6th section, always a different creative from the first ad, sidebar card and end banner.
- No cut-off heads anywhere. Photos crop with object-fit:cover, so every people photo has a focal point in the `.ph[data-key=...] img{object-position}` block in src/index.html. When adding a photo, add its focal point and check it at 1280 and 390 in every shape it appears (cards, hub hero, ad cards, banners). If the source itself slices a face, crop the source file (piano.jpg was cropped to a hands-at-the-keys shot).

## Ad coverage (owner, Dec 5 2026)
- Every page shows 1 to 2 Home Happenings ads on desktop, tablet and phone. Guides: one in-body card after the third section, plus the sidebar card on desktop (1024px+) or the end banner on phones and tablets (hhbn-mob). Hubs: top wide ad plus one grid ad after the 6th card. County and town pages: the hh-county promo on all 21 counties ("Now in Essex and Passaic" outside HH_COUNTIES/HH_NEAR). Any other page with no ad gets one end banner from route().
- No ads on: scams-nj, report-elder-abuse-nj, estate-planning-nj, inherited-house-nj, transfer-car-after-death-nj (grief pages, owner OK Dec 31 2026), About, Spanish pages, search.
- The "Fact-checked against official sources" line sits at the start of the bottom disclaimer, not in the byline (owner, Dec 5 2026).

## Home Happenings ad copy (owner, Dec 5 2026)
- Every ad says "From $40 a session" (HH_PRICE; owner, Dec 10 2026: hourly rates start at $60, but half-hour lessons start at $40, so never say "$40 an hour"). Life Story Films ads (np:1) show no price.
- Keep each ad to a short headline plus one short line, even on phones (text-wrap balance/pretty).
- Location: HH_TOWNS lists the towns Home Happenings serves. A town page names the town only if it is on that list ("In-home activities in Verona"). Essex and Passaic county pages name the county. Everything else says "Essex and Passaic County". Never imply service outside the list.

## Headers, thumbnails and SEO polish (owner, Dec 5 2026)
- Guide subheaders (the dek under the title) are 2 to 3 lines max on phones. Any guide whose dek runs long has a `dekM` (about 110 characters or less) in its JSON, shown under 700px; desktop shows the full dek. A 3-line clamp is the backstop. Give every new guide a dekM if its dek is over about 120 characters.
- No "By Seniors of NJ staff" byline. The header shows the updated date and read time only.
- No repeated thumbnails side by side: varyThumbs() in src/index.html swaps a card photo for a related one (THUMB_ALT) when the same photo was used in the last 5 cards. The guide's own page keeps its photo.
- Search titles stay at 65 characters or less (use seoTitle when the on-page title is longer).
- Readability floor: body text 16px+, labels 13px+, ad trust line 14px.

## Ad text layout (owner, Dec 6 2026)
- Every line of ad text is one line, or two even lines (text-wrap:balance on all ad headlines and body lines). No 3-line ad text and no one or two word leftovers.
- The trust line is two nowrap chips ("✓ Background checked" and "✓ From $40 a session") that sit side by side or stack cleanly. The home band line is "Checked local pros." plus the price, as two nowrap pieces; the area is already in the yellow pill, so don't repeat it.

## Ad lengths (owner, Dec 7 2026)
- Mix short and long Home Happenings ads: short ones name one activity (slim strips), medium ones name three or four (mix), long ones show a chip list of eight activities (many, many2 in HH_ADS, rendered as .hhchips). Phones under 414px and the desktop sidebar show five chips plus "+ more"; chips never pass two rows. Only real Home Happenings activities (Fitness, Art, Music, Yoga, Tech Help, Meal Prep, Life Stories, Gardening, Chess, Cards). Keep Life Stories out of chip lists so "From $40 a session" stays true (film ads stay np:1).
- No popups of any kind (owner, Dec 7 2026): no cookie banner, signup popup or arrival prompt.
- Narrow phones: a max-width 359px block keeps the header, lists, FAQ summaries, section headers and the county map inside 320px. All 456 pages checked at 320, 360 and 390px with no sideways scroll.
- Ad photos must show the activity the ad names first (owner, Dec 7 2026): piano keys and hands, the painting, cards on the table, the phone in hand, plants. Text that pairs with a photo leads with that photo's activity (painting photo: "Art, music..."). The kitchen (family at a table), couple-walking and grandparent-child photos don't show meal prep, training or a film, so the cook, fit, film, short5, short6 and short7 creatives and their end banners are out of rotation until real photos of cooking, a trainer session and a life-story interview are added.
- Ad alignment (owner, Dec 8 2026): ads must look lined up. From 700px the county and town promo is a two-column card (photo fills the left 38 percent top to bottom, text column centered with even padding); from 1024px the wide hub ad uses a 42 percent photo column. Prices stay on one line. Checked at 390, 768, 1024 and 1440px.

## What Home Happenings is (owner, Dec 8 2026)
- About half the ads show "At-home lessons and activities for older adults" (HH_WHAT) under the Home Happenings name; hhWhat(k) picks by page path so a page with two ads always has it on one. The home band always shows it. No "Ad" or "Sponsored" word on any ad.
- Ad photos should show the activity being done, ideally two people (a pro or family member with an older adult) at home. The shell cannot download stock photos, so new two-person photos must be added by hand.

## Email list (owner, Dec 10 2026)
- Every signup form (footer, in-guide card, slide-up) posts to Netlify Forms (form "newsletter", backup) AND to netlify/functions/subscribe.mjs, which adds the reader to Resend as a contact with properties source_site="Seniors of NJ" and signup_page. All of Aaron's content sites use the same Resend account and the same source_site tag so every list lives in one place (Resend > Contacts, filter by source_site). The Resend plan allows only 3 segments, so tag with properties, not segments.
- The function needs CONTENT_RESEND_API_KEY (Netlify env, functions scope), the key of the separate content-sites Resend account (owner, Dec 19 2026: content-site emails never go in the Home Happenings Resend account; tagged source_site, signup_page, network=content_sites). Without it the function skips Resend and Netlify Forms still keeps the signup. It sends a short welcome email from hello@seniorsofnj.com only after seniorsofnj.com is verified in Resend (DNS records: resend._domainkey TXT, send MX/TXT, rsend CNAME). The welcome email never mentions Home Happenings.
- Slide-up (suSlide in src/index.html): English guides only, appears after the reader passes half the article, once per visitor (localStorage sonj_su), closes with one tap or Esc, never shows during prerender (navigator.webdriver). Same copy as the other signups.

## SEO structure (Dec 10 2026)
- Town pages: title "<Town> NJ senior center, senior services and care" (shorter form if over 62 chars), a "Care and help at home near <Town>" link grid (careLinks: only county guides that exist), and a 5-question FAQ built from the town's own data (faqBlock sets window.__pageFaq, which build_static.js turns into FAQPage schema). Town pages also get Place schema with the senior center as CivicStructure.
- County pages: title "<County> NJ senior services: office on aging, rides and care", care link grid and a 4-question FAQ.
- Hubs, /articles, /towns, /counties and /es get CollectionPage + ItemList schema; tools get WebApplication; articles get citation (their sources) in Article schema; steps pages can carry faq and sources in extras.json.
- llms-full.txt (full text of every English guide) is written next to llms.txt on every build.
- Search Console shows our strongest pages are town and county senior center pages (positions 7 to 12). When adding towns, pick ones people already search for (queries that land on /towns/). Don't build pages that compete with Aaron's other sites (Senior Living Spots owns senior living community listings, Senior Move Helper owns move managers, Park & Path owns parks, Free Happenings owns free events, The Sandwichers covers caregiver life topics).
- North Jersey town and county pages (Essex, Passaic, Bergen, Hudson, Morris, Union, Sussex, Warren) get a second ad: an end banner (.hhbn-town) placed before the Nearby section, so they show 2 ads like the guides (owner, Dec 10 2026).
- Wave 19 (Dec 10 2026): nursing home guides now cover 19 counties (Hunterdon and Salem have under 5 certified homes, so no page), hospice all 21, caring-for-aging-parent and senior transportation for the big North Jersey counties, plus about 40 new towns. Where a facility's own site could not be opened at fact-check time, the phone is Medicare's and labeled "(number listed by Medicare)".

## Ad colors and sister ads (owner, Dec 11 2026)
- Home Happenings ads rotate five color skins by page path (hhSk/hhSkC in src/index.html: cream, white, dark green, sage, sky). Two ads on one page always differ. Skins are fixed per page, never changed per visit (no load flicker, stable for Google).
- Talk to Remember (talktoremember.com, same owner) gets a small card on a few memory and family guides only (TTR_PAGES): it replaces the Home Happenings sidebar card on desktop and the end banner on phones, so those pages still show 2 ads and Home Happenings stays the large majority. No more than about 6 to 8 pages. Never in guide text.
- Owner agrees: 1 to 2 ads per page, no more. Other sister content sites get footer and occasional contextual links, not ads.
- South Jersey (owner, Dec 11 2026): pages for Atlantic, Burlington, Camden, Cape May, Cumberland, Gloucester and Salem (county pages, their towns, and guides ending -<county>-county-nj; HH_SOUTH) show NO Home Happenings ads, only one Talk to Remember card. Statewide guides and Central/Shore pages keep Home Happenings ads. Remove a county from HH_SOUTH if Home Happenings starts serving it.
- Life Story Films card (lsfAd, getlifestoryfilms.com, no price) on LSF_PAGES (memoir, gift ideas, holiday events). South Jersey pages rotate one slot between Talk to Remember, Life Story Films and an email signup card (altSlot). About 1 in 9 statewide guides without the in-guide signup card show a signup in the sidebar/end-banner slot instead of a Home Happenings ad. Never more than 2 ads per page.
- Duplicate content (Dec 11 2026): series pages (hospice, funeral homes, county guides) must read as their own pages: no pasted provider blurbs or word-for-word generic sections; link the statewide guide instead. Check new pages with scratchpad uniqcheck-style 6-word overlap; aim 65%+ unique. Find care help main page shows 4 per category with "See all"; town pages shorten countywide notes repeated on 3+ towns.

## Talk to Remember share and AI visibility (owner, Dec 11 2026)
- Talk to Remember takes about 10 percent of one-ad pages (non-North county and town promos via altH(slug+"t1")%10===0) and about 30 percent of the second slot on two-ad pages (guide sidebar/end-banner slot via altH(slug+"ttr")%10<3, North town and county second banner via altH(p2+"t2")%10<3). Home Happenings stays the large majority; never more than 2 ads per page.
- robots.txt (written by scripts/build_static.js) allows every crawler and names the AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot, xAI and others). Never block them. llms.txt and llms-full.txt are rebuilt every build.
- Scheduled upkeep: "Seniors of NJ weekly update" (Mondays) keeps figures and dates current and does a light AI visibility check; "Monthly AI and search visibility audit, all content sites" (3rd of each month) checks robots, sitemap, llms.txt and schema across every content site.

## No sticky ads (owner, Dec 19 2026)
- Sidebar ads scroll with the page; any .aside holding a sponsored link or signup is position:static. Never make an ad sticky or fixed. Max 2 ads per page still holds.

## Optional town on signup cards (owner, Dec 24 2026)
- The in-guide signup cards (signup(cls,1)) add an optional "Your town (optional)" field with suggestions from TOWNS and county town lists (suTown in src/index.html). Footer and slide-up stay email-only to keep signups easy. The town goes to Netlify Forms and to Resend as property town (subscribe.mjs retries without it if the account lacks that property).

## Home Happenings page and Search Console fixes (owner, Dec 24 2026)
- /article/home-happenings/ is live again as a plain, factual explainer of the service (what it is, activities, area, booking, price from $40, the five pro checks, contact) with one "See pros near you" button (rel sponsored, utm_campaign=hh_page). No review, rating or recommendation wording, no Advertisement or ownership note on the page (owner, Dec 24). Facts only from homehappenings.com. It stays out of hub lists, site search and llms-full, has no Article schema and no ads. build_static.js now reads HH_LIVE from src/index.html (the old in-page check always returned false, so the page was never built).
- robots.txt also disallows /.netlify/ (Google had tried the subscribe function URL); the function sends x-robots-tag noindex.

## Spanish town pages (owner, Dec 31 2026)
- Only for heavily Spanish-speaking towns (now: Perth Amboy, New Brunswick, Union City, West New York, North Bergen, Elizabeth, Paterson, Dover, Plainfield). A town gets one by adding an `es` object in towns.json (intro, sc, tr, lib, places[] in the same order as the English places). Translate only what the English page says; never add facts.
- Route /es/pueblo/<slug>/ (esTownPage in src/index.html), hreflang pairs with /town/<slug>/, linked from the English page ("Leer esta página en español"), the /es index and llms.txt. No ads on these pages. Office and program names stay in English, as on their official sites.
- Town pages need enough verified local detail to stand on their own; small towns with no own senior center (Milltown, Cranbury, Jamesburg, Helmetta, South River) were skipped as too thin.

## The AI Growth Room ads (owner, Dec 31 2026)
- Business pages carry ads for The AI Growth Room (theaigrowthroom.com/join, same owner) instead of Home Happenings: AGR_PAGES (starting-a-business-after-60-nj) gets both slots (in-body card after the 3rd section plus sidebar/end banner); AGR_SLOT (working-after-60-nj) gets it in the second slot only. agrAd() in src/index.html, green card with the AGR badge, rel sponsored, utm_campaign=sonj_ads. Only claims from theaigrowthroom.com (free weekly call, apply to join). Max 2 ads per page still holds. Add new business pages to these lists, never to guide text.

## One unique photo per guide (owner, Dec 31 2026)
- Every guide has its own photo. No two guides on a site share one, and Seniors of NJ and Seniors of NY never share one either. Data: src/content/photos.json, slug -> {id, alt}. id is a free Unsplash photo id (never Unsplash+, never AI images).
- Adding a guide means adding its photo: pick a relevant landscape photo on unsplash.com (license=free), check it by eye, write a plain alt text that says what is in the picture (no dashes, no "elderly", name a place only if it is certain; Spanish guides get Spanish alt text). scripts/build.sh stops if a guide has no photo or a photo repeats (scripts/photos.js).
- Photos are served from our own domain at /photo/<slug>.jpg (plus -sm, -card, -wide, -sq) by Netlify rewrites written to site/_redirects at build time. Image sitemap entries, Article schema image and crop=faces (no cut-off heads) come from the same file. Keep the `photo` field in each guide too: it is the fallback picture and the share card picture.
- varyThumbs() now only touches non-guide photos (hubs, towns); guide cards use phA() and are never swapped.
- No browser in the session? Take the closest topic from data/photo-reserve.json (free Unsplash photos already looked over by eye, split so the two sites never overlap), move it into photos.json and delete it from the reserve. Keep its alt text to what the topic says. Refill the reserve when it runs low.
