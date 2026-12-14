# ScamShield

ScamShield is a Russian-language prototype for checking suspicious messages, URLs, and phone-number formats.

## Current prototype

- Responsive dark interface with a new shield identity.
- Message, URL, and phone tabs.
- Rule-based checks with human-readable explanations and safety recommendations.
- Result circle shows the count of threat-level findings, not a confusing score fraction.
- Distinguishes "no threat indicators found" from "confirmed safe". A clean result is not a safety guarantee.
- PWA manifest, service worker, and install guidance for iPhone and Android.
- Welcome screen for visitors who have not signed in. Guest access is session-only.
- Optional Cloudflare Workers AI backend source in `worker/`.

## Important: what is and is not live

The static website currently runs the deterministic browser checks. The AI Worker source is prepared but is **not deployed or connected yet**. To activate AI analysis, deploy the Worker in `worker/` and set `SCAMSHIELD_AI_ENDPOINT` in the final script block of `index.html` to the deployed Worker URL.

Authentication is also **not connected**. The current account window is an honest placeholder, not a working registration/login system. Do not use it to imply that accounts or cloud history exist.

## AI deployment

See [worker/README.md](worker/README.md). The Worker uses the Cloudflare Workers AI binding and does not expose a model API key in browser code. Before public launch, restrict CORS to the actual website origin, add rate limiting and abuse controls, and publish a clear privacy notice.

## Current limitations

- No real account system, cloud history, or subscription billing.
- Phone numbers are not checked against a live reputation/complaint database.
- Links are not checked against live phishing feeds, DNS, redirects, or certificate reputation.
- AI is inactive until the Worker is deployed and configured.
- The result is an aid, not a guarantee that a message, URL, or number is safe or fraudulent.
- Do not send passwords, SMS codes, full card details, or other highly sensitive information to a prototype.

## Roadmap

1. Deploy and test the AI Worker.
2. Connect real authentication and user-controlled data deletion.
3. Add live URL/phone threat-intelligence sources.
4. Add tests for false positives and false negatives.
5. Add subscription billing only after the backend, privacy model, and account flows are ready.
