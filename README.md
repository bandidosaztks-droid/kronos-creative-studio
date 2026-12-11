# Kronos Creative Studio

Build KRONOS AI, a production-minded AI creative studio for image and video creation/editing. This is a real responsive full-stack application, not a static mockup. Work in clear phases and prioritize a complete, polished foundation with working navigation, auth, data model, role security, and functional UI states. Do not claim AI generation works until a real provider is configured.

PRODUCT / BRAND
- Product name: KRONOS AI.
- Brand: futuristic premium; deep space black/navy backgrounds, electric blue and vivid violet accents, restrained cyan highlights, subtle glow, glass-like dark surfaces, clean modern typography, accessible contrast.
- Tagline: “Libera tu imaginación... el límite eres tú.”
- Responsive: mobile-first Android browser/PWA experience and desktop layouts. Use accessible touch targets and a desktop sidebar / mobile bottom navigation.
- Languages: multilingual with automatic browser-language detection; Spanish default fallback; include English and a clean i18n architecture so more languages can be added. Provide a language override in settings.
- Product should feel like a premium creative studio, not a generic admin template.

ACCOUNT TYPES / SECURITY
- One application with distinct experiences based on server-authorized roles: owner, admin, user. Public registration always creates a regular user; never expose a role selector or allow users to self-assign privileged roles.
- Owner-only Control Center route and navigation must be enforced server-side / through secure database policies, not merely hidden in UI.
- Owner has unlimited INTERNAL app credits (generation requests do not decrement their internal balance). This does NOT mean external model APIs are free. Track provider cost/usage separately for every request, including owner requests, and show it only in the owner/admin cost dashboard.
- Bootstrap owner securely using a server-side environment secret such as OWNER_EMAIL or a secure one-time owner bootstrap flow. Never hardcode a real email, API key, or secret. Never trust a client-supplied role, user ID, price, or credit balance.
- Admin permissions are configurable and must not automatically grant owner-only financial/provider-secret controls.
- Users see only their own projects, assets, jobs, credit balance, subscriptions, and history. Enforce row-level security.
- Add secure authentication (email/password and OAuth only if available/configured), password reset, session handling, sign out, and protected routes.
- Do not publish the app or enable public production payments without explicit owner approval.

CORE NAVIGATION
1. Home / dashboard
2. Create images (text-to-image)
3. Edit images (image upload + instruction, mask/inpainting-ready UX)
4. Create videos (text-to-video)
5. Image to video
6. Video editor workspace (initial MVP can provide project/timeline UI and export-ready architecture; do not fake actual editing/rendering)
7. My projects / assets / gallery
8. Credits and plans
9. Account settings / language
10. Owner-only Control Center

CREATIVE WORKFLOWS
- Each creation tool has prompt/instructions, upload where relevant, model selector, automatic intelligent model recommendation, optional manual model override, aspect ratio, output count/quality/duration options only when supported by selected provider, estimated credit cost for public users, generation button, job status/progress, cancel where supported, retry, results preview, download, save to project, and clear errors.
- Automatic mode recommends the best configured/available provider based on task type, capability, latency, price and availability. Manual mode lists only configured providers/models that support the selected task. Never fabricate model availability or capability.
- Build a provider adapter/service layer for image generation, image editing, text-to-video and image-to-video. Keep provider API keys server-side (environment secrets / secure edge functions). Never expose secrets in frontend code.
- If no real provider credentials are configured, provide a clearly labelled demo/preview mode with sample outputs and simulated job states. Do not represent demo output as real AI generation. Include an owner setup screen explaining which provider secrets are missing.
- Use asynchronous job records for long-running video and image tasks. Persist status: queued, processing, succeeded, failed, cancelled; store provider, model, prompt, parameters, timestamps, cost, credit transaction and output references.
- Preserve original uploaded media; create a new derived asset for edits. Include before/after comparison for image edits where applicable.
- Add prompt assistant / Prompt Master that helps improve prompts, but do not silently alter the user's prompt without showing the revised version and allowing edits.
- Gallery supports filters by media type, date, status and project; private by default. Users can delete their own assets and projects with confirmation.

CREDITS / COMMERCIAL MODEL
- Public users: configurable free allowance, credit packs and subscription plans. Do not invent real prices; use clearly marked editable placeholder plans until owner configures pricing and payment provider.
- Estimate and deduct credits atomically on the server only after validating the job and before dispatch, with a transaction ledger and idempotency protection. Refund credits automatically for eligible provider failures/cancellations according to configurable rules.
- Owner: no internal credit deduction, but provider costs still logged. Admin may be configured with a quota; never assume unlimited.
- Show public users balance, ledger, usage history, plan details and purchase flow placeholders until payment integration is configured.
- Payment provider integration must remain disabled until credentials and webhook verification are configured. Never simulate successful real payments.

OWNER CONTROL CENTER
- Overview: user counts, jobs, success/failure, active usage, provider spend, revenue only when real payment data exists.
- User management: search, role display, suspend/reactivate, inspect account usage. Do not expose passwords or secrets.
- Provider management: configured provider status, supported task types/models, availability, default/auto routing, provider cost estimates, secret configuration status (never reveal secret values).
- Model routing rules: task type, priority, cost/quality preferences, enabled state.
- Credits and plans: edit allowances, packs, subscriptions and refund rules; maintain audit log.
- Costs: provider cost by provider/model/task/user/date, including owner usage. This dashboard is private.
- Feature flags and maintenance mode.
- Audit log for sensitive owner/admin actions.
- Owner's private tools and experimental settings must never appear in public user navigation or API responses.

DATA / BACKEND
Use Lovable's supported backend/database stack. If Supabase is available, use Supabase Auth, PostgreSQL, Storage and Edge Functions. Design normalized tables for profiles, roles/permissions, projects, assets, generation_jobs, providers, model_catalog, credit_wallets, credit_transactions, subscriptions, payment_events, provider_usage_costs, feature_flags, and audit_logs.
- Add migrations/schema and row-level security policies. Enforce authorization in server-side functions as well as database policies.
- Store media in private buckets with signed URLs and ownership checks.
- Validate file type, file size and upload limits. Never accept arbitrary executable uploads.
- Add rate limiting / abuse controls for public generation endpoints.
- Add clear privacy/consent notice for uploaded media and generated content.
- Do not store provider secrets in database tables readable by users.

DESIGN / QUALITY
- Build polished responsive pages with reusable components, loading, empty, error and success states, skeletons, accessible forms and keyboard support.
- Use consistent design tokens for color, typography, spacing, radii, shadows and focus states.
- Avoid dead buttons. If a capability is not connected yet, show a truthful “Setup required” state and a clear owner-only configuration path.
- Include realistic sample/demo data only when clearly labelled as demo.
- Add onboarding that explains how to create the first image/video and where projects are saved.
- Include terms/privacy placeholder pages and account deletion flow.
- Do not use external provider APIs from the browser.

DELIVERY PLAN
Phase 1: establish brand/design system, responsive app shell, auth, role-aware routing, dashboard, navigation, language detection/selector, core creative workflow screens, projects/gallery, owner Control Center shell, backend schema/RLS and demo mode. Ensure the app runs and every visible control has a meaningful behavior.
Phase 2: implement and test one real image provider end-to-end, including secure secrets, job queue, storage, cost logging and credit ledger.
Phase 3: add image editing, video generation and image-to-video provider adapters one by one, based on configured credentials and actual provider capabilities.
Phase 4: payment integration, subscriptions, analytics, hardening, accessibility, performance, PWA installability and production launch checklist.
Do not block Phase 1 on missing API keys. Do not claim later phases are complete until implemented and tested.

ACCEPTANCE CRITERIA
- App works on phone and desktop.
- Spanish is default and language detection works with a manual override.
- Public signup cannot create owner/admin.
- Owner-only routes and actions are denied by server/database authorization for normal users.
- Owner jobs do not decrement internal credits but their external provider costs are logged.
- Public credit balances change only through validated server-side ledger transactions.
- Provider keys are never shipped to the client.
- Missing integrations are clearly labelled; demo mode is never misrepresented.
- Users cannot access another user's projects/assets/jobs.
- No production payment or public launch occurs without owner approval.
Start by implementing Phase 1. After implementation, summarize what is actually working, what is demo-only, what integrations/secrets remain to configure, and any security or deployment steps still required.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e14d3eec-c779-482c-8ce4-a40d39d17828).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
