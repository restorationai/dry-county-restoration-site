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
  certifications: ["IICRC Certified Firm", "IICRC WRT (Water)", "IICRC ASD (Structural Drying)", "IICRC AMRT (Mold)", "OSHA Trained"] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipNFeoZjfjI_v7suHHhLEEPerlqZp8pX-L1K2X3S.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOYYMD1qBkVmEFLwwBUQ5_BWG1yPTrXNNB3aJJE.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPxcGUf-wjRB2Yzwlfz8OzooRxROY_uIG55fyNo.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipMFA7Xjy8e3-A7UEFlipkLMeAXNOoUmf3J-alEl.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPllbHquwFHiDnUxRkclh5L-x5UuYZ-DTgFYkZq.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOSbYGhp39BdDiQU-xdZPbBbnqpJqlG_C8aX1Jh.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPwIO1oG5TSe_scyZ3fMxRWBLccm-kkp1hSfxwC.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipNhB7GEAircpe-Os98LzruXp9iigg4r5_uIcKDA.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipM_CWyncBqSsQqotn9xUdz2HQiTLudp9cRYtQBF.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPRuEMEPUdR3G3xt-ajnI_sRGc_NRvAvfK34lUV.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPbGh664mqxqiGhUEMqQOctvkls8tA6jKLUQawA.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOmbdU74iUC8aEwBaMYulE1eFu6mClEPUCWMVFV.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPNRnm7b2DeZkXufSIA3kx4UVBJnNQ9AzMx6o-7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOWtQ-0D5pBPMWqFB23_pG8Urqtm_34OvqN4LJw.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/r1793220529_gbp-AF1QipMC0RgJ8DZxou9fv0cqcjxKJ_mZbTWXESM_wXPt.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipM4n4WKVGFuKUn1MVKplys60ZQgSNpxF2H2YMav.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipNkSWkkHxbHo5oJW0-uPgXcZ3-H7uheiRmfJSd0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipPkQyL8hD9nmMx4n5yJ0IxovVUtKor_wvYQR9fv.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOGDL7ousbAc38SUtjWprKH26EWpM12p6Zf48DM.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/r1795042488_gbp-AF1QipNrzwxutBlmpCxc7Wp6_7PtZUx7SVqDxFi1Wfy5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/r1796227934_gbp-AF1QipPhQSP6-JG--iH-LTRvVpDfSvg3mNWHout55hlv.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/gbp-AF1QipOX2ikvIuFBtL_UrZOqpuO0vZ-0jnF7HRZp6UQB.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/r1795042380_gbp-AF1QipPUBHKW4Gv57vJDUL1Fbb9IMogoQi1wylYlgoIr.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786204636937/job-photos/posted/r1794876805_gbp-AF1QipNEnwwb9rGwqBRDUanhluEpLKwxDwVQfmbBVUBo.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/drycountyrestoration/", "https://maps.google.com/maps?cid=2637755477782444584", "https://www.yelp.com/biz/dry-county-restoration-corona", "https://homeguide.com/ca/rancho-santa-margarita/water-damage-restoration/dry-county-restoration--llc-wO9xjzogb", "https://www.yellowpages.com/corona-ca/mip/dry-county-restoration-581383435/gallery?lid=581383435"] as string[],
  awards: [{"name": "Best Water Damage Restoration Services in Corona, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/corona", "kind": "list", "text": "Rated one of the best water damage restoration services in Corona, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Corona, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Corona, CA"}, {"name": "11 Best Riverside, CA Water Damage Restoration Services", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/riverside", "kind": "list", "text": "Rated one of the best water damage restoration services in Riverside, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Riverside, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Riverside, CA"}, {"name": "Best Water Damage Restoration Services in Ontario, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/ontario", "kind": "list", "text": "Rated one of the best water damage restoration services in Ontario, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Ontario, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Ontario, CA"}, {"name": "Best Water Damage Restoration Services in Chino, CA", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/california/chino", "kind": "list", "text": "Rated one of the best water damage restoration services in Chino, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in Chino, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in Chino, CA"}] as { name: string; year?: string | number; category?: string; organizer?: string; url?: string; image?: string; short?: string; kind?: string; text?: string; badge?: string; sealTitle?: string; sealSub?: string; cardTitle?: string }[],
  awardsSection: {"headline": "Rated One of the Best in Corona", "intro": "Independent recognition from Expertise.com."} as { headline: string; intro: string },
  credentials: [{"name": "Contractor License", "kind": "license", "number": "1083555", "state": "CA", "url": "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in CA (#1083555)"}, {"text": "IICRC-certified technicians (WRT, ASD, AMRT)"}, {"text": "IICRC Certified Firm"}, {"text": "OSHA Trained"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "104",
  gbpReviews: [
    { author: "Jose", rating: 5, text: "Really glad to learn mopping it up myself only traps moisture.", when: "November 2026" },
    { author: "No", rating: 5, text: "We've got an older rental with questionable wiring and aging plumbing, so I wanted to understand what actually drives a general contracting bill before we touch anything. Talking with the team here I got a clear sense of how permits and prep work factor into the final number instead of just…", when: "November 2026" },
    { author: "William", rating: 5, text: "A guy from Dry County Restoration mentioned a leak job where the homeowner noticed a damp spot creeping up one kitchen wall for weeks before calling anyone. Once his crew got behind the cabinets they found a supply line had been weeping slowly for months, enough to warp the wood underneath. He told…", when: "November 2026" },
    { author: "Bren", rating: 5, text: "Straightforward, friendly, and helpful!", when: "November 2026" },
    { author: "Isaac", rating: 5, text: "The Bussniess is Awesome thanks again !", when: "November 2026" },
    { author: "Marco", rating: 5, text: "Good energy drink steady energy", when: "November 2026" },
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
