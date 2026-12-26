# Descended From Immigrants

Open-source website and future print-on-demand storefront for a non-profit reinvestment model: sell conversation-starting merchandise, use surplus first to fund inclusive public-awareness advertising about Britain's reliance on migrants and refugees, and use further surplus to support migrants, refugees and community projects once sufficient funds are available. The long-term ambition is direct support; no individual profit distribution. Operating costs, refunds, tax, advertising and community-project allocations should be transparent.

**Status:** initial concept, not a trading organisation or a live shop. No payments, tracking, or personal data collection. Product illustrations are concepts, not production artwork or available items. Legal structure, governance, beneficiary criteria, consumer terms, tax and seller details require human review before trading. No existing entity or charity affiliation is implied.

## Development

- `npm test` checks the static concept's essential content and safety boundaries.
- `npm run preview` serves the draft on localhost; visit http://127.0.0.1:8080.
- `site/index.html` is a self-contained responsive landing-page concept.
- `prompts/00-project-brief.md` is the durable product brief. `prompts/01-commerce-and-governance.md` describes the planned commerce workflow and launch gates.

## Commerce roadmap

Use the architectural lessons from the I-PACE Owners' independently managed Printify/Stripe storefront proof of concept (kanzi/ipace-owners #193) where licensing and review allow. No customer records, campaign memberships, production configurations, secrets, assets or live payment accounts are shared. Reusable order catalogue, quote, signed webhook and idempotent fulfilment logic should be extracted into generic, independently tested components, never coupled to the I-PACE database. Do not copy code without checking its licence and contributors' rights.

1. Agree mission, product artwork and legal/financial governance.
2. Create standalone staging environment and test provider accounts; catalogue, GBP pricing, delivery quotes, refunds and accessible checkout.
3. Validate signed payment webhooks, replay handling, order idempotency, no fulfilment before verified payment and private order data.
4. Obtain human review of security, accessibility, claims, consumer terms and actual operational costs; only then publish to the owned domain.
5. Reconcile actual net proceeds; publish aggregate, privacy-preserving allocation reports. Do not claim donations or grants before actually made.

## Licence

MIT (initial original software). Third-party code and assets retain their own licences. Merchandise artwork and branding are not granted a product-use licence simply by appearing in this repository; agree appropriate rights before production.
