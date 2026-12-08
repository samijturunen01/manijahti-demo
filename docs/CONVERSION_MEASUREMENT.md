# Conversion measurement – Manijahti Oy

Internal document, 8.12.2026. **Nothing is measured in the demo**: no analytics, pixels or cookies are
active. The starter's `track()` calls are in place and become real only in production with an
approved provider and visitor consent.

## Primary metric

Phone calls to 0500 182 281 started from the site (`phone_click`, with `location`) – the company sells by phone.
A click is not a sale: confirm the real outcome with Jussi (how many calls led to work).

## Secondary metrics

| Event | Where | Meaning |
|---|---|---|
| `form_start` / `form_submit_success` | Contact page form | Qualified written requests (service, location, schedule) |
| `cta_click` (`label` e.g. `tarjous_murske`) | Hero, service pages, closing bands, mobile bar | Interest in a quote per service |
| `service_interest` | Home service selector | Which services visitors explore |
| `directions_click` | Contact page | Visits to the yard |
| `email_click` | Footer, contact page | E-mail contacts |

No personal data in events (the starter's sanitiser strips it).

## Implementation requirements

1. Customer approval of the analytics tool (GA4 or a privacy-friendly alternative) and a consent banner designed for the site.
2. `ANALYTICS_ID` as a GitHub repository variable, production mode.
3. Mark `form_submit_success` and `phone_click` as key events.
4. Update the privacy notice (it describes analytics automatically when active).

## Baseline

The old site has no analytics we could inspect, and **no lab speed baseline was measured for the demo**
(speed is handled by the starter's built-in rules and `npm run check`). Ask the customer for a rough
baseline: calls/requests per month that came "from the website".

## Optimisation ideas after launch

- Hero headline wording ("Kuorma-autot ja koneet työmaallesi") vs. a service-led variant.
- "Soita Jussille" vs. "Soita" in the mobile bar.
- Form completion: is the address field a barrier for private gravel buyers?
- Which service pages produce calls; whether a price indication for gravel would help.
