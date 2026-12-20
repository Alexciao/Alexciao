# Documents

For Word, Google Docs and PDF: reports, proposals, letters, invoices, quotes, CVs. Documents use the light theme. Sizes are for A4; Letter is the same with its own margins.

## Tool setup

- **Word:** install the three fonts from `assets/fonts/`, then File → Options → Save → “Embed fonts in the file”. Martian Mono at regular width, one size smaller, since Word can’t narrow it.
- **Google Docs:** Font → More fonts → add Funnel Display, Funnel Sans and Martian Mono; Martian Mono at regular width, one size smaller.
- **PDF:** export from either with fonts embedded, or build it as HTML with the kit’s CSS and print to PDF.

If the fonts can’t be embedded or installed, say so in your reply rather than substituting another typeface.

## Page

- White background (paper `#F4F4F2` only for screen-only documents), ink text.
- Margins 20 mm sides, 22 mm top and bottom.
- **Header on every page:** the horizontal lockup (`assets/logo/lockup-horizontal-lit.svg`, or the black variant for one-colour print), top-left, aligned to the margin through its built-in clear space. 40 mm wide on page 1, 30 mm on the rest.
- **Footer on every page:** “Alex Corazza · alexcorazza.com · alex@alexcorazza.com” left and the page number right, in Martian Mono 7.5 pt, ink 60%.

## Type

| Role | Style |
| --- | --- |
| Title | Funnel Display 500, 28 pt, leading 1, tracking −0.035em |
| Heading 1 | Funnel Display 500, 18 pt, tracking −0.03em, 20 pt above, 8 pt below |
| Heading 2 | Funnel Display 500, 13 pt, tracking −0.02em, 14 pt above, 4 pt below |
| Body | Funnel Sans 400, 10.5 pt, leading 1.5, ink 85% |
| Lede (first paragraph under the title) | Funnel Sans 400, 13 pt, leading 1.45, ink 70% |
| Caption, meta line, figure | Martian Mono width 87.5, 8 pt, ink 60% |
| Link | Iride; underlined on screen, plain in print |

No full stops at the end of titles or headings.

## Elements

- **Tables:** hairlines only (ink 10%), header row in Funnel Sans 500, numbers right-aligned in Martian Mono. No fills, no vertical rules.
- **Callout:** a paper box with a 14 px (≈ 4 mm) radius and a hairline ring; one per page at most.
- **Lists:** plain hyphens or numbers; short items.
- **Accent:** Iride for links and the single key figure per page. Nothing else coloured.
- **Images:** 22 px (≈ 6 mm) radius, hairline ring.

## Language

- English: “you”, plain and direct.
- Italian: “Lei” in quotes, contracts, invoices and formal proposals to businesses; “tu” in informal letters and messages to people you already talk to that way.
- Personal and client documents speak as “I”. Product documents speak as the product.

## Invoices and quotes

- Header lockup as above; “Invoice” / “Fattura” or “Quote” / “Preventivo” in Funnel Display 28 pt right, its number and date under it in mono.
- From / to blocks in Funnel Sans; VAT numbers, IBAN and codes in mono.
- Line items table: description in Funnel Sans; quantities, rates and amounts in mono, right-aligned.
- Total: Funnel Display 500, 18 pt, the amount in Iride (black for one-colour print). That is the page’s one highlight.
- Payment terms in body text, plain: what, how much, by when.

## Letters and proposals

- Opening and closing in the brand voice: direct, no stock phrases.
- Sign off “Alex Corazza” in Funnel Sans 500, with role and contact in mono under it.

## Checks

- [ ] Lockup in every header (40 mm on page 1, 30 mm after) and the contact footer on every page.
- [ ] Mono only in captions, figures, footer and codes.
- [ ] One accent: links and at most one key figure per page.
- [ ] Italian formal documents use “Lei”.
- [ ] Print versions use white paper and a proofed Iride, or the black logo variant.
