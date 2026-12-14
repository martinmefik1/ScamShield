# ScamShield AI Worker

## Engine
Cloudflare Workers AI with the default model @cf/zai-org/glm-4.7-flash. This model is listed among those available on Workers Free and supports multilingual instruction-following and reasoning. The model is combined with deterministic Russian-language scam rules. ScamShield uses a specialized system prompt and regression examples; it does not fine-tune the base model weights. AI findings without a literal quote from the submitted text are discarded.

## Endpoints
- GET /health — checks AI and D1 binding.
- GET /contacts — official Russian emergency and Bank of Russia contact numbers.
- POST /analyze — text, URL and phone analysis in one request.
- POST /phone/report — accepts a report only with explicit consent; new reports are pending moderation.

## Link safety
The Worker does not open arbitrary user URLs, follow redirects, or download page content. It checks address structure, the Bank of Russia warning-list API, plus PhishTank and optional URLhaus threat-intelligence APIs. This avoids malicious downloads and SSRF. A future isolated browser/sandbox can be added if page-content analysis is required.

## Free inference allowance
Cloudflare Workers AI documents a free allocation of 10,000 Neurons per day. GLM-4.7 Flash is listed among models available on Workers Free. Once exceeded on the Free plan, inference requests stop until the daily quota resets. It is not unlimited. Check https://developers.cloudflare.com/workers-ai/platform/pricing/ and https://developers.cloudflare.com/workers-ai/models/.

## Deploy from GitHub without installing tools locally
1. Create a Cloudflare account and open Workers & Pages.
2. Select Create application, then GitHub, and authorize Cloudflare to access the GitHub repository.
3. Choose `martinmefik1/ScamShield`, branch `main`.
4. Set the project root directory to `worker`.
5. Leave the build command empty. Use deploy command `npx wrangler deploy`.
6. The Worker name must remain `scamshield-ai`, matching `wrangler.toml`.
7. Save and deploy. Cloudflare returns a `workers.dev` URL.
8. The Wrangler configuration already declares the Workers AI binding as `AI`. Verify it in the Worker settings if the dashboard asks.
9. Set the Worker runtime variable `ALLOWED_ORIGINS` to the exact ScamShield website origin before public launch.
10. Paste the deployed Worker URL (without trailing slash) into `config.js` as `AI_API_URL`.

## D1 phone report database (optional)
1. Create a D1 database named `scamshield-reports`.
2. Run `schema.sql` against it.
3. Add a D1 binding to the Worker named `DB`.
4. Phone reports then store a one-way hash and last four digits only. Every community report begins as `pending`; a moderator must review it before it can count as a confirmed report.

Without D1, phone checks explicitly report that the ScamShield community database is not connected.

## Threat-intelligence sources
- Bank of Russia warning-list API: https://www.cbr.ru/inside/warning-list/ and https://www.cbr.ru/development/warning-list/
- PhishTank: https://www.phishtank.org/faq.php. Individual URL lookup works without an API key at a lower rate; a free registration key may improve limits. API: https://www.phishtank.org/api_info.php
- Russian phone reputation API, КтоМнеЗвонит.РФ: https://xn--b1afgfgmhddf1bj.xn--p1ai/developers. Free access by application and assigned per-minute / per-day limits. Save its key as Worker secret WCM_API_KEY. The score reflects community reports, not a verified finding about the subscriber; low/unknown does not mean safe.
- URLhaus: https://urlhaus.abuse.ch/api/. Requires an Auth-Key. Its community API is under fair-use terms; commercial/for-profit usage may require an enhanced subscription.

## Phone reputation
There is no complete public state database of every scam / spam phone number in Russia. The Bank of Russia warning list concerns organizations and financial-market projects, not private individuals or caller numbers. User reports are stored as hashes and remain pending until manual review. Caller ID can be spoofed.

Official contacts included:
- Emergency services: 112, 101, 102, 103, 104 — https://mchs.gov.ru/
- Bank of Russia contact center: 300 and 8 800 300-30-00 — https://www.cbr.ru/contacts/

## Privacy and security
- Submitted text is sent to Cloudflare Workers AI. The Worker code does not write message bodies to D1.
- Never put API secrets in `index.html` or `config.js`.
- Restrict `ALLOWED_ORIGINS` to the deployed site, and configure rate limiting before public launch.
- The Worker does not automatically open unknown sites. No match in a reputation database is not proof of safety.
- This analysis is a tool for risk assessment, not a guarantee of fraud detection.
