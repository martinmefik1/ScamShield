# ScamShield

ScamShield is a Russian-language, mobile-first helper for spotting common signs of scams in pasted messages, URLs and phone numbers.

## Current free version

- One unified input: paste a message, one URL, one phone number, or a mixture. The browser detects URLs and telephone-number-like strings automatically.
- A redesigned responsive interface with a transparent shield mark, first-visit install guidance and a welcome screen explaining the product.
- A local rule-based analyzer with explanations, severity labels, recommended actions and a unique finding count. Repeated rules do not inflate the count.
- A URL by itself or a phone number by itself is not treated as proof of fraud. They are shown as context where relevant.
- The content is analyzed in the browser and is not sent to a server.
- PWA manifest and service worker with a versioned cache.
- Sample messages are included for quick manual testing.

## Important limitations

- **No neural network is connected in this version.** The analyzer uses local heuristics and can produce false positives or miss new scam patterns.
- There is no live phishing/domain reputation feed, no phone-number complaint database and no verification of the sender's identity.
- The result is not a guarantee that a message, website or number is safe or fraudulent.
- No registration, cloud history, account synchronization or subscription billing is implemented. The welcome screen does not pretend otherwise.

## Next development stage

1. Add automated test cases for common fraud patterns and benign messages.
2. Evaluate a free AI inference option and deploy a server-side endpoint without exposing credentials in the browser.
3. Add live URL and phone reputation sources with clear source/date disclosure.
4. Only then consider accounts, user-controlled data deletion and subscriptions.

## PWA deployment

The site is static and can be hosted with GitHub Pages. For install prompts to work, serve the site over HTTPS. On iPhone, use Safari's Share menu and "Add to Home Screen"; on Android, use the browser's install or add-to-home-screen command.