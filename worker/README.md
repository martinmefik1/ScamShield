# ScamShield AI Worker

## Engine
Cloudflare Workers AI with current default model @cf/qwen/qwen3.8-27b. The model is combined with deterministic Russian-language scam rules. AI findings without a literal quote from the submitted text are discarded.

## Endpoints
- GET /health — checks AI and D1 binding.
- GET /contacts — official Russian emergency and Bank of Russia contact numbers.
- POST /analyze — text, URL and phone analysis in one request.
- POST /phone/report — accepts a report only with explicit consent; new reports are pending moderation.

## Link safety
The Worker does not open arbitrary user URLs, follow redirects, or download page content. It checks address structure, the Bank of Russia warning-list API, plus optional URLhaus / PhishTank threat-intelligence APIs. This avoids malicious downloads and SSRF. A future isolated browser/sandbox can be added if page-content analysis is needed.

## Free inference allowance
Cloudflare Workers AI documents a free allocation of 10,000 Neurons per day. Once exceeded on the Free plan, inference stops until the quota resets. It is not unlimited. Check https://developers.cloudflare.com/workers-ai/platform/pricing/ and https://developers.cloudflare.com/workers-ai/models/.

## Deploy
1. Create a Cloudflare account and a D1 database named scamshield-reports.
2. Run schema.sql against the D1 database.
3. Bind Workers AI as AI and D1 as DB in Worker settings.
4. Optional Worker secrets: URLHAUS_AUTH_KEY and PHISHTANK_API_KEY.
5. Set ALLOWED_ORIGINS to the exact deployed ScamShield origin before public launch.
6. Deploy the Worker and paste its workers.dev base URL into config.js as AI_API_URL.
7. Configure rate limiting before public launch.

The Worker can operate without D1. Without optional feed keys, those sources report not_configured.

## Phone reputation
There is no complete public state database of every scam/spam phone number in Russia. The Bank of Russia warning list concerns organizations and financial-market projects, not private individuals or caller numbers. User reports are stored as hashes and remain pending until manual review. Caller ID can be spoofed.

## Data sources
- Bank of Russia warning list and API: https://www.cbr.ru/inside/warning-list/ and https://www.cbr.ru/development/warning-list/
- URLhaus: https://urlhaus.abuse.ch/api/ (Auth-Key required; commercial/for-profit use may require an enhanced subscription under fair-use terms).
- PhishTank: https://www.phishtank.org/faq.php
- Emergency numbers 112, 101-104: https://60.mchs.gov.ru/deyatelnost/press-centr/novosti/5469897
- Bank of Russia contacts 300 and 8 800 300-30-00: https://www.cbr.ru/contacts/

## Privacy
Submitted text is sent to Cloudflare Workers AI. Never place API secrets in index.html or config.js. Keep the Worker origin restricted, add rate limiting, and do not log message bodies. This tool is not a guarantee of fraud detection.
