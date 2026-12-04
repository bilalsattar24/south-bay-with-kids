# South Bay with Kids — Local Business Directory Plan

Modeled on the Scottsdale Scoop directory system (shared by John Apolinar, @itsjohnapolinar, Dec 2026): a free-to-join directory of local businesses that feeds the site's guides, stays trustworthy through an active cleanup pass, and pays for itself by selling the top two "featured" spots in each category. Adapted here for a parent audience in Torrance and the South Bay — and wired into South Bay with Kids' actual goal: **email subscribers**, not just traffic.

Seed data: `data/directory/listings.csv` — 72 verified businesses across 14 categories, seeded December 2026.

---

## 1. Category taxonomy (14 categories, Torrance-first)

Chosen for (a) how often South Bay parents actually search for them, (b) how many real businesses exist locally to fill the page, and (c) whether anyone in the category plausibly pays for placement.

| # | Category | Seeded | Why it earns a page |
|---|----------|--------|---------------------|
| 1 | Indoor Playgrounds & Play Spaces | 8 | Highest parent search intent in the area (Del Amo cluster); party upsells make featured spots valuable |
| 2 | Swim Schools & Lessons | 5 | Year-round enrollment, safety-driven purchase — parents research heavily |
| 3 | Dance Studios | 6 | Strong local supply; recital-season search spikes |
| 4 | Martial Arts | 4 | Classic parent research category; thin in Torrance proper, may expand to Redondo/Gardena later |
| 5 | Gymnastics, Tumbling & Kids Fitness | 7 | Deep local supply, strong franchise presence |
| 6 | Birthday Party Venues & Family Entertainment | 6 | The single most "where should we book?" question parents ask; venues live on party bookings |
| 7 | Kids' Haircuts | 3 | Thin market (only 3 dedicated options found) — scarcity makes the #1 spot worth more, not less |
| 8 | Tutoring & Learning Centers | 5 | Franchise-heavy (Mathnasium, Kumon) — franchisees buy local marketing |
| 9 | Pediatric Dentists & Orthodontists | 5 | Dental practices are proven local advertisers; high lifetime value per patient |
| 10 | Preschools & Childcare | 5 | The highest-stakes parent search there is; waitlist-driven |
| 11 | Family Restaurants | 5 | Fills "where can we eat with the kids" searches; pairs with weekend roundup content |
| 12 | Museums, Aquariums & Attractions | 4 | Traffic anchors (Cabrillo, Madrona Marsh) — mostly nonprofits, so these pages exist to pull search traffic into the signup loop, not to sell featured spots |
| 13 | Music Lessons | 4 | Steady evergreen demand |
| 14 | Youth Sports & Leagues | 5 | Volunteer-run nonprofits — community listings that build goodwill and registration-season traffic; featured here is a sponsorship conversation, not a standard ad sale |

**Geography rule:** Torrance first, then the rest of the South Bay (Redondo Beach, Hermosa Beach, Manhattan Beach, Gardena, Carson, Lomita, Palos Verdes, plus Lawndale, El Segundo and San Pedro where a venue is a genuine South Bay family destination — e.g. Cabrillo Marine Aquarium, Scooter's Jungle). Anything outside that footprint fails the cleanup pass.

**Held back for v2:** after-school programs & camps (seasonal — add before summer camp season, it's a natural second directory), party rentals/entertainers, family photographers, indoor climbing. Add a category only when it can launch with ≥3 verified listings.

## 2. Page spec

### Directory index page (`/directory`)
- All 14 categories with counts, a search box, and a "Featured this week" strip pulling 3–4 featured listings across categories.
- The email signup block (same form as the homepage) above the fold and again at the bottom.

### Category page (`/directory/<category>`)
- Featured listings first (max 2, clearly badged), then all basic listings A–Z — the Scottsdale rule: alphabetical fairness for free listings, paid placement only in the two featured slots.
- Short parent-voice intro (2–3 sentences: what to look for, price ranges, age fit) — this is what makes the page rank and what makes it feel edited rather than scraped.
- Email signup block at the bottom of every category page.

### Basic listing page (free) — `/directory/<category>/<business-slug>`
- Business name
- Street address + embedded map / "Get directions" link
- Phone (tap-to-call)
- Website link
- Category tag(s)
- One-line description (what it is, who it's for)
- **Email signup block** — non-negotiable, on every listing page (see §3)

### Featured listing (paid) — everything above, plus:
- Placement in one of the **top two spots** on the category page (and rotation into the index page's featured strip)
- "Featured in South Bay with Kids" badge on the listing and category page
- Photo gallery (up to ~6 photos)
- Hours of operation
- Deals/offers block (e.g. "First class free", "$20 off a birthday party") the business can update
- Extended description written in parent voice
- Quote/contact requests delivered by email (party venues, dentists, preschools — the categories where a lead is worth real money)

### Pricing (straight from the Scottsdale model)
- **Featured: $29/month or $290/year**, per category, **only two featured spots per category** — scarcity is the product.
- Basic listings are always free. No pay-to-be-listed, ever — that's what keeps the directory complete and trustworthy.
- At 14 categories × 2 spots, a sold-out directory is 28 featured listings ≈ $810/month at monthly pricing — realistic year-one target is a fraction of that; the categories most likely to sell first are Party Venues, Pediatric Dentists, Swim Schools, Tutoring and Indoor Playgrounds (all flagged in the seed data).

## 3. The growth loop (why this exists)

The directory is not a side page; it's the subscriber engine the rest of the site feeds:

1. **Weekend roundups and event posts link to directory pages.** When the Thursday roundup or a letter mentions an event at Cabrillo Marine Aquarium, a party at DIG IT, or a class at a dance studio, the venue name links to its directory listing — not (only) to the venue's own site. Readers land on a page we control.
2. **Every directory page carries the email signup.** Directory pages are exactly the pages Google sends local searchers to ("indoor playground torrance", "kids haircut near me", "swim lessons south bay"). Each of those visitors is a parent in the exact footprint — the highest-quality signup audience the site can get, free. The signup form is the same one as the homepage (southbaywithkids.com — note `/subscribe` 404s; the form lives on the homepage, so directory pages should embed that same form/flow, not link to a /subscribe URL).
3. **Listings feed content back.** New featured deals become letter blurbs ("DIG IT is doing $20 off parties this month"); category pages become linkable answers the Instagram account can point to ("full list of indoor playgrounds in Torrance — link in bio"); seasonal pushes (camp season, registration season, party season) get natural landing pages.
4. **Businesses promote their own listings.** A featured business shares its badge/page with its own audience — borrowed distribution, the same way Scottsdale Scoop's featured businesses amplify him.

Success metric: newsletter signups attributed to directory pages, then featured-spot sales. Follower counts are not the point of this asset.

## 4. Cleanup rules (the trust layer)

Per the model post: a directory full of bad listings is worse than no directory. Every listing — seeded or submitted — passes these checks at intake and on a quarterly re-check:

- **Open:** currently operating. Closed businesses are removed, not marked.
- **In-area:** physical address inside the Torrance / South Bay footprint in §1. Out-of-area listings are removed even if the business is real.
- **Kid-relevant:** genuinely serves kids/families as a primary audience. A general business that merely tolerates kids doesn't qualify.
- **Real and reachable:** verifiable street address; phone and website checked where they exist. A field that can't be verified is left blank, never filled in from a guess.
- **No duplicates:** one listing per physical location. Chains get one listing per location (e.g. the two Torrance Chuck E. Cheese locations are legitimately two listings).
- **Removal log:** every removal is logged with a reason (closed / out of area / duplicate / not kid-relevant / bad data), and the old URL redirects to its category page so no link — ours or Google's — breaks. This log is the audit trail that keeps the cleanup honest.

Seed-data honesty notes (from the December 2026 seed): a handful of listings have a blank phone or website because it couldn't be verified from sources (flagged in their notes in `listings.csv`) — those get confirmed or completed in the launch cleanup pass, not guessed. Two listings carry out-of-area-looking phone area codes exactly as the businesses publish them (flagged in notes).

## 5. Site integration spec (for whoever maintains southbaywithkids.com)

Muse can't edit southbaywithkids.com directly — the site is run by the user's own pipeline/bot. This is the handoff spec for adding the directory to it:

**New page types**
- [ ] Directory index page at `/directory` (category grid + search + featured strip + signup block)
- [ ] 14 category pages at `/directory/<category-slug>` (featured-first, then A–Z basics)
- [ ] ~72 listing pages at `/directory/<category-slug>/<business-slug>` generated from `listings.csv` (columns map 1:1 to the basic page spec in §2)
- [ ] Signup form embedded on all three page types, reusing the existing homepage form and its submit endpoint (do **not** link to `/subscribe` — it 404s)

**Data**
- [ ] Listing store (table or collection) with fields: name, category, address, phone, website, description, featured (bool), featured_rank (1|2), photos[], hours, deals, status (active/removed), removal_reason, created_at, updated_at
- [ ] Import `listings.csv` from this package as the initial dataset
- [ ] Removal = status flip + redirect from the listing URL to its category page (per §4)

**Business submission flow**
- [ ] Public "Add your business — free" form (name, category, address, phone, website, contact email) posting to a review inbox/queue — nothing goes live unreviewed
- [ ] Review step applies the §4 cleanup rules before publishing; submitter gets a confirmation email with their live listing URL

**Featured checkout**
- [ ] "Get featured" page explaining the two-spots-per-category rule and pricing ($29/mo or $290/yr)
- [ ] Stripe checkout (subscription for monthly, one-time or annual subscription for yearly) keyed to business + category; payment activates `featured` in the listing store, lapse deactivates it
- [ ] Featured badge + photo/hours/deals fields unlocked only for featured listings; deal updates via a simple business-facing form or by email to the site inbox

**Content wiring**
- [ ] Weekend-roundup / events pipeline: when an event's venue matches a directory listing, link the venue name to the listing page
- [ ] Sitemap inclusion for all directory pages (these pages are an SEO asset — that's the point)

## 6. Launch sequence

1. **Seed (done).** 72 listings researched and verified — `listings.csv` / `listings.md` in this folder.
2. **Cleanup pass.** Work the flagged items in the seed notes (unverified phones/websites, the two out-of-area area codes, Jumpify's current hours, Scooter's Jungle's field details). Apply §4 to the whole seed; log anything removed and why. Target: every live listing has a verified address, and no blank field is blank because nobody looked.
3. **Site build.** Hand §5 to the site pipeline; import the cleaned CSV; QA the index, two category pages and a sample of listing pages (signup form working on each).
4. **Publish free listings.** Announce in the Wednesday letter and one Instagram post: "We built a directory of kid-friendly businesses in the South Bay — every listing free, every one checked." Ask readers what we missed (submissions = engagement + free data).
5. **Featured outreach.** Pitch the flagged candidates first (see the FEATURED CANDIDATE notes in `listings.csv` — 2–3 per major category, chosen for review volume, ratings and how much a booking/patient/student is worth to them). Pitch order: Party Venues and Pediatric Dentists first (clearest ROI story), then Swim, Tutoring, Indoor Playgrounds. The pitch: top-two placement on the page parents find when they're deciding, $29/mo, cancel anytime, badge included. One email + one Instagram DM per business; no mass blast.
6. **Operate.** Quarterly cleanup re-check; new submissions reviewed weekly; featured deals refreshed monthly in the letter; signup attribution from directory pages reviewed monthly against the subscriber goal.
