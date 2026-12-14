# ScamShield

ScamShield is a Russian-language prototype that helps people spot common warning signs in suspicious messages, URLs, and phone numbers.

## Current MVP

- Responsive single-page interface for desktop and mobile.
- Message checks for common social-engineering patterns: urgency, requests for SMS codes or card data, suspicious transfers, remote-access apps, fake prizes, and impersonation.
- Basic URL structure checks, including HTTP, IP-based hosts, Punycode, unusual subdomains, and suspicious URL patterns.
- Phone number format checks with clear disclosure that no live reputation database is connected.
- Explanations and practical safety recommendations.
- Analysis runs locally in the browser. Text is not sent to a server in this prototype.

## Run locally

Open `index.html` in a modern browser. No build step or dependencies are required.

## Important limitations

This is a rule-based prototype, not an antivirus and not a guarantee that a message, URL, or phone number is safe. The current version does not query live threat-intelligence feeds, perform OCR, store accounts or history, or process subscriptions. A low score must never be treated as proof of safety.

## Next steps

1. Add automated tests for the detection rules.
2. Add server-side API and carefully selected threat-intelligence sources.
3. Add optional screenshot OCR with explicit consent and data minimization.
4. Add accounts, history, deletion controls, and subscription billing only after the backend and privacy model are ready.
