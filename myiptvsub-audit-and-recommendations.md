# Reference Website Audit — myiptvsub.com
(Test/troubleshooting run of the audit workflow — real data, live-fetched)

## PART 1 — AUDIT FINDINGS

### SEO fundamentals
- Title tags: unique, keyword-rich, consistent pattern ("Page | My IPTV Sub") — PASS
- Meta descriptions: present, compelling, within length on every page checked — PASS
- Meta keywords tag: absent — no ranking impact either way, not a real gap
- H1: exactly one per page, matches intent — PASS
- URL structure: clean, lowercase, hyphenated, descriptive — PASS
- Canonical tags: present and self-referencing on every page checked — PASS
- /sitemap.xml: present, well-structured (lastmod, changefreq, priority weighting) — PASS
- /robots.txt: present, sensible (blocks /api/ and /checkout, allows everything else) —
  PASS, but does NOT explicitly name AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended, CCBot) — they're not blocked, but also not explicitly welcomed
- Internal linking: strong on blog posts (7+ internal links on the one post sampled)
- Keyword footprint (from earlier Semrush check): only ~10 tracked keywords, 0% organic
  traffic — the site is technically solid but has almost no real-world ranking success
  yet

### AEO / GEO (AI answer engine readiness)
- /llms.txt: MISSING (404) — real, free gap
- FAQPage schema: present on homepage, genuinely direct Q&A content — PASS, AI-citable
- Direct-answer structure: FAQ answers are specific and concrete (prices, speeds,
  device lists) — PASS
- AI crawler access: implicit (robots.txt doesn't block them) but not explicit
- Zero external citations found in blog content (see below) — this materially weakens
  how citable the content is for an AI engine looking for sourced, verifiable claims

### Structured data / schema
Actually a strength of this site — broader coverage than many competitors:
- Organization schema (contactPoint, areaServed, sameAs) — PASS
- WebSite schema — PASS
- FAQPage schema (homepage) — PASS
- Article schema on blog posts, author/publisher correctly typed as Organization — PASS
- BreadcrumbList schema — PASS
- Product schema on the pricing page — PASS
All validated as well-formed JSON-LD on every page sampled.

### Accessibility (partial check — not a full WCAG audit)
- Viewport meta present — PASS
- Skip-to-content link present — PASS (a genuinely good practice, often missing)
- Semantic landmarks (banner, nav, main, contentinfo) used correctly — PASS
- Alt text: 0 missing on the 2 images sampled on the homepage — PASS (small sample)
- Full color-contrast and keyboard-navigation testing was NOT done in this pass —
  would need a dedicated tool (axe, Lighthouse) for a real verdict

### Content / E-E-A-T
- About page exists but is generic — "My IPTV Sub Support Team," no named individuals,
  no credentials, no real company history/backstory — a genuine Expertise/Experience
  signal gap
- 10 blog posts found, good length (1,224 words on the one sampled), well-structured,
  decent internal linking
- ZERO external source links found in the blog post sampled — no citations to any
  outside authority at all — this is the single clearest content gap on the whole site
- ALL 10 blog posts carry the exact same publish date (November 3, 2026) — reads as a
  batch-launched blog rather than one that's actively, continuously maintained; a
  freshness/trust signal weakness
- No customer reviews/testimonials surfaced on any page checked
- Only one sameAs entity link (a Telegram channel) — thin entity/authority footprint

## PART 2 — RECOMMENDATIONS TO OUTPERFORM THIS REFERENCE SITE
(Framed as direct build instructions — this is what the copy website needs to do
better, point by point, matched to each finding above)

1. **Add /llms.txt at root.** The reference site has none. This is a free, direct win
   for AI-answer-engine visibility — already required by Prompt A's Section 4, confirmed
   here as a real advantage to claim.

2. **Explicitly name AI crawlers in robots.txt** (GPTBot, ClaudeBot, PerplexityBot,
   Google-Extended, CCBot) rather than relying on an implicit blanket allow. Already
   required by Section 4 — confirmed worth enforcing strictly here.

3. **Cite real external sources on every blog post — at least 2-3 per post.** The
   reference site has zero citations anywhere checked. This is the single easiest,
   highest-impact content advantage available: genuinely sourced claims beat
   unsourced ones for both human trust and AI-answer-engine citability. Already
   required by Section 6C — this audit confirms it's a real, exploitable gap, not
   just a generic best practice.

4. **Add genuine, specific credibility signals to the About page** — real company
   details, how long the business has operated, anything verifiable — rather than a
   generic "our support team" page. Only include what's actually true (per the
   no-fabrication rule); even a modest number of concrete, real details beats the
   reference's fully generic version.

5. **Publish and update the blog on a real, staggered cadence** rather than
   batch-launching everything on one date, and keep dateModified genuinely current
   over time. This is an operational/publishing-practice note for after launch, not
   something to build once — but it directly addresses a freshness weakness the
   reference site visibly has (all 10 posts dated identically).

6. **Match or exceed the reference's schema coverage — don't regress below it.** This
   is actually the reference site's strongest area (Organization, WebSite, FAQPage,
   Article, BreadcrumbList, Product schema all present and valid). The copy website's
   Section 5 requirements already match or exceed this, so no gap to close here — just
   don't accidentally ship with less structured data than the reference already has.

7. **The honest, most important finding:** this reference site is technically solid —
   good on-page SEO, strong schema, decent content structure. Its real weakness isn't
   execution quality, it's that it currently has almost no organic traffic or ranking
   (10 tracked keywords, 0% traffic from the earlier Semrush check) — which, on a site
   this technically sound, points to a backlink/authority gap rather than a content
   gap. On-site work (items 1-6 above) closes the content/trust gaps, but if the real
   target site has a similar profile, winning head-to-head on competitive keywords
   will likely also require real link-building — the one lever this build process
   deliberately doesn't execute (draft-only, per this system's own rule). Set that
   expectation with the client/friend now, not after 100 blog posts.

8. **Not verified in this pass, worth checking before relying on it either way:**
   Core Web Vitals and full WCAG contrast/keyboard testing. Run PageSpeed Insights and
   axe/Lighthouse on the actual target reference site before assuming either site's
   standing on performance or accessibility.
