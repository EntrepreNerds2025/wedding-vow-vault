# Architecture rules

- Use Lovable Cloud for app-owned server-side functionality; it provides a managed execution environment without a persistent sandbox server.
- Send contact inquiry notifications through the built-in app email infrastructure once a sender domain is configured; do not depend on the unavailable external CRM or expose email credentials to the browser.
- Keep contact submission response validation and network-error handling in a shared client helper so all inquiry forms retain input on failure and only confirm an explicit successful send.
- Use the SDK CORS headers on every public inquiry response so browser requests remain compatible with SDK-added headers.
- Generate route-specific static HTML heads after the Vite build so crawlers receive each public page's own title, description and canonical without running JavaScript.