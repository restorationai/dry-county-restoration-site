// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "dry-county-restoration",
  displayName: "Dry County Restoration",
  shortName: "Dry County Restoration",
  legalName: "Dry County Restoration",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Dry County Restoration, LLC",
  domain: "drycountyrestoration.com",
  canonicalUrl: "https://drycountyrestoration.com",
  phone: "(951) 667-9910",
  phoneRaw: "+19516679910",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(833) 482-9643",
  trackingPhoneRaw: "+18334829643",
  email: "info@drycountyrestoration.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2020",
  primaryCity: "Corona",
  primaryState: "CA",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Corona",
  addressState: "CA",
  streetAddress: "9064 Pulsar Ct. Suit I ",
  postalCode: "92883",
  lat: "33.8752945",
  lng: "-117.566444",
  placeId: "ChIJBQyutfy53IARKDqQsaEwmyQ",
  googleCid: "",
  imagesBase: "https://images.drycountyrestoration.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-211581WVBQ",
  clarityProjectId: "zkj0wav3cs",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["1083555"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "OSHA Trained"] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/199553600974c0359b15.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/899baf90caeb98c153b8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/84ffe6e1ecbb5ca24d55.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/98534833d873575ae4c2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/2cab60a955219e9299ce.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/5be95bc8a1b2799c46c7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/fd5e506de9b037b4eaae.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/51ab484cb28d58b9247a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/7162bfaacca85fe5e292.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/1b208ea66bcd579d288a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/fa93bb36fe0b6e5b6cd3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/4bbf5e0d0ca405cc43b6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/ffdf7d186c8038c1fe0b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/1244a52a2b23699596a6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/0c8a231aa233e6af9ed3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/88cc5e596d239ded42c8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/ca6036ea275ad51fd000.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/50a3f4d3e05bf0402a2a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/d3556b4cfee762291171.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/9dd3080c0445704aa9cf.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/d9ce5d979cc419b58e2a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/f6c299b921a6d0e936a9.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/d25b81b2441b31d36bdc.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/site-gallery/0cb07f2dd22e009e11bc.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/drycountyrestoration/", "https://maps.google.com/maps?cid=2637755477782444584", "https://www.yelp.com/biz/dry-county-restoration-corona", "https://homeguide.com/ca/rancho-santa-margarita/water-damage-restoration/dry-county-restoration--llc-wO9xjzogb", "https://www.yellowpages.com/corona-ca/mip/dry-county-restoration-581383435/gallery?lid=581383435"] as string[],
  awards: [{"name": "Best Water Damage Restoration Services in Corona, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/corona", "kind": "list", "text": "Rated one of the best water damage restoration services in Corona, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Corona, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Corona, CA"}, {"name": "11 Best Riverside, CA Water Damage Restoration Services", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/riverside", "kind": "list", "text": "Rated one of the best water damage restoration services in Riverside, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Riverside, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Riverside, CA"}, {"name": "Best Water Damage Restoration Services in Ontario, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/ontario", "kind": "list", "text": "Rated one of the best water damage restoration services in Ontario, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Ontario, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Ontario, CA"}, {"name": "Best Water Damage Restoration Services in Chino, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/chino", "kind": "list", "text": "Rated one of the best water damage restoration services in Chino, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Chino, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Chino, CA"}] as { name: string; year?: string | number; category?: string; organizer?: string; url?: string; image?: string; short?: string; kind?: string; text?: string; badge?: string; sealTitle?: string; sealSub?: string; cardTitle?: string }[],
  awardsSection: {"headline": "Rated One of the Best in Corona", "intro": "Independent recognition from Expertise.com."} as { headline: string; intro: string },
  credentials: [{"name": "Contractor License", "kind": "license", "number": "1083555", "state": "CA", "url": "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in CA (#1083555)"}, {"text": "IICRC Certified Firm"}, {"text": "OSHA Trained"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "104",
  gbpReviews: [
    { author: "Kelli", rating: 5, text: "This evening, my husband and I came home to a water leak around 6:30 p.m., with water leaking from our second floor down into our laundry room. One of our neighbors suggested we call Dry County Restoration for water remediation. I called, and one of the owners, Stephen Gimenez, answered the phone…", when: "December 2026" },
    { author: "Jose", rating: 5, text: "Really glad to learn mopping it up myself only traps moisture.", when: "November 2026" },
    { author: "No", rating: 5, text: "We've got an older rental with questionable wiring and aging plumbing, so I wanted to understand what actually drives a general contracting bill before we touch anything. Talking with the team here I got a clear sense of how permits and prep work factor into the final number instead of just…", when: "November 2026" },
    { author: "William", rating: 5, text: "A guy from Dry County Restoration mentioned a leak job where the homeowner noticed a damp spot creeping up one kitchen wall for weeks before calling anyone. Once his crew got behind the cabinets they found a supply line had been weeping slowly for months, enough to warp the wood underneath. He told…", when: "November 2026" },
    { author: "Bren", rating: 5, text: "Straightforward, friendly, and helpful!", when: "November 2026" },
    { author: "Isaac", rating: 5, text: "The Bussniess is Awesome thanks again !", when: "November 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Corona, CA.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Dry County Restoration serves Corona and the surrounding CA area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
