AFRICA MARKET PLACE - COMPLETE WEBSITE UPDATE

This archive combines the latest enhanced home page, marketplace and visitor inbox, seller dashboard with the revised PayPal flow, admin console, messaging files, support chatbot, WebP logos, and Vercel settings.

DEPLOYMENT
1. Back up your current project.
2. If not already applied, run setup/amp-messaging.sql in Supabase SQL Editor. Do not publish the setup folder.
3. The separately delivered paypal-checkout.sql must be run and swift-function/index.ts deployed in Supabase. Both are intentionally excluded from this archive, as requested.
4. Copy all website files in the root of this archive into your existing Vercel project. Do not upload setup/ or this README. Preserve any custom Vercel configuration or project files and merge cleanUrls if needed.
5. Ensure your Supabase PayPal secrets and exact allowed HTTPS origins are configured, then redeploy.
6. Test visitor and seller messaging using separate accounts; check payment status and pending checkout recovery before accepting real payments.

The existing $20 and $60 annual plans, Mobile Money options, and AMP branding are retained. Prior admin demo controls outside messaging remain unchanged.

VERIFICATION
Website JS syntax and local asset references checked. Prior simulated messaging and PayPal tests passed; live Supabase SQL execution, merchant configuration and real checkout have not been verified.
