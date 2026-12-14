# ScamShield AI Worker

This Worker provides the server-side AI analysis endpoint used by the web client.

## Deploy

1. Create a Cloudflare account and install Wrangler.
2. From this folder run `npx wrangler login`.
3. Deploy with `npx wrangler deploy`.
4. Copy the resulting `https://....workers.dev` URL.
5. In `index.html`, set `AI_API_URL` to that URL (without a trailing slash).

The Worker uses the Cloudflare Workers AI binding and the `@cf/meta/llama-3.1-8b-instruct` model. No model API key is placed in browser code. Enable Workers AI for the Cloudflare account and check current usage limits and billing before public launch.

## Privacy and limitations

- Request bodies are processed for inference and are not written to a database or application log by this code.
- The endpoint currently has permissive CORS for the public prototype. Before launch, restrict allowed origins to the deployed ScamShield domain.
- Add rate limiting, abuse protection, request-size limits at the edge, monitoring, and a privacy notice before opening the endpoint publicly.
- Model output is not a guarantee of fraud detection. The browser also runs deterministic rules and merges their findings with AI findings.
- The phone-number feature does not query a phone reputation database. The link feature does not perform DNS, certificate, redirect, or live phishing-feed checks.
