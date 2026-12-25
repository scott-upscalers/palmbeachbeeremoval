# Template notes — beehiverescue.com (studied 2026-12-23)

Static HTML site: one stylesheet (`/assets/style.css`), one script (`/assets/main.js`), Inter 400–900.
No scroll animations. Hover: buttons lift 2px, cards lift 4px + bigger shadow, area links shift 3px right.

## Tokens
honey #F2A900 · honey-dark #D98E00 · charcoal #1B1B1B · ink #2A2A2A · cream #FFF9EC · leaf #1F7A4D ·
leaf-dark #155C39 · gray #5b5b5b · line #ececec · danger #D7263D · radius 14px · max width 1180px ·
shadow 0 10px 30px rgba(0,0,0,.10) · shadow-lg 0 20px 50px rgba(0,0,0,.16) · body 17px / 1.65.
Hero: #10331f with green gradient overlay over a photo + honey radial glow top-right.
Page hero (inner pages): linear-gradient(160deg,#10331f,#1F7A4D).

## Global chrome
Top bar (charcoal, 3 messages separated by honey dots) → sticky white header (brand with honey bee
circle + small green uppercase line, flat menu, ghost "Free Quote", green "Call" pill) → … → cream
section with honey CTA band → charcoal footer (4 columns + bottom line) → sticky mobile call bar
(<980px: green Call + honey Free Quote).

## Home (in order)
Hero (eyebrow, H1, honey sub, lead, 4 chips, 2 CTAs, trust row | lead card form #quote) → services
grid 9 cards + "See all 11" → "Our Work" 3 photos (cream) → 4 numbered steps + cost link →
dark stats bar (4) → "Why" split: checks list + call | Africanized bee card (green top border) →
area link grid (cream) + "View all" → FAQ accordion (6) + "See all FAQs" → CTA band → footer.

## Inner pages
Page hero (crumbs, H1, intro, honey call + ghost-on-dark quote) → split 1.6fr/1fr: prose | sticky
sidebar (lead card + "Other Services" checks card). Service page: lede, includes list, photos, 5-step
ordered list, price factors, aftercare, Africanized callout, area links, FAQ. City page: local intro,
where we find bees, services cards, why, emergency, cost, nearby areas, FAQ, guides card.
Index pages: card grid / comparison table + prose. Cost page: table + factors + FAQ.

## Our differences (by decision)
- Navbar adds Services / Service Areas dropdowns and "In the Media"; header container 1280px and no
  ghost "Free Quote" button so 7 items fit (quote stays in hero, CTA band, mobile bar).
- No licence/insurance, response-guarantee, star-rating or job-count claims (client hasn't given them).
- "Our Work" shows 6 client job photos (template: 3); city pages and the cost page also carry 2 job photos each.
- Extra page: In the Media (client request).
