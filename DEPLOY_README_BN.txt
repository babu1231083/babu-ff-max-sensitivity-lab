BABU FF MAX SENSITIVITY LAB V10.5 — DEPLOY PACKAGE

PROJECT STRUCTURE
- site/ : public website (index.html, PWA, icons, SEO files, headers)
- netlify/functions/ : server-side AI and login-free recovery-key sync functions
- backend/SUPABASE_SCHEMA.sql : private cloud sync table schema
- netlify.toml : publish and function paths

IMPORTANT DEPLOY METHOD
For the FULL package (including Netlify Functions), use Git-based deployment or Netlify CLI. Netlify must build/deploy the functions from netlify/functions. The netlify.toml file already defines publish="site" and functions="netlify/functions".

Git deployment steps:
1. Extract this ZIP.
2. Upload the ENTIRE extracted project folder contents to a GitHub repository, preserving folders (site/, netlify/functions/, backend/ and netlify.toml at repository root).
3. In Netlify choose Add new project / Import from Git, connect that repository, and deploy. Netlify reads netlify.toml; confirm publish directory is site and functions directory is netlify/functions.
4. Netlify builds/deploys the functions when the Git-connected project is built.

Static-only alternative:
If you only want to publish the public website without AI/Cloud Functions, upload the site/ folder to Netlify Drop. The AI and Cloud Sync buttons will report that their backend is not configured. Netlify's manual deploy does not run a build command, so do not use static-only drag/drop if you expect functions to work.

FEATURES IN THIS BUILD
- Responsive website and rule-based starting profile generator.
- Expanded searchable Android/iPhone device model catalogue, saved profiles, test history and local feedback.
- JSON export and validated restore for moving local data between devices.
- PWA manifest, service worker, app icons and offline shell.
- SEO: title/description, canonical, Open Graph, JSON-LD, robots.txt and sitemap.xml.
- Security headers in site/_headers.
- Optional AI Advice frontend + server-side Netlify Function scaffold.
- Optional login-free recovery-key cloud sync frontend + Netlify Function scaffold.

SERVER CONFIGURATION (NOT ACTIVE UNTIL YOU CONFIGURE IT)
AI function: set OPENAI_API_KEY, OPENAI_MODEL, AI_ALLOWED_ORIGIN. Before setting AI_ENABLED=true, configure production rate limiting/abuse protection. Never put API keys in site/index.html or share them in chat.

Cloud sync: create a Supabase project, run backend/SUPABASE_SCHEMA.sql, then set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and SYNC_ALLOWED_ORIGIN in Netlify. After testing, set SYNC_ENABLED=true. Never expose the service-role key in the browser. A 64-character Recovery Key is the vault credential; keep it private and backed up.

USER TASKS STILL REQUIRED
1. Deploy the full project using Git or Netlify CLI.
2. Set server environment variables and configure AI rate limiting before enabling AI.
3. Configure Supabase and test cloud sync before enabling it.
4. Buy/connect a custom domain if desired; then update canonical URL, Open Graph URL, robots.txt and sitemap.xml.
5. Verify site ownership and submit sitemap in Google Search Console.
6. AdSense: obtain eligible publisher account/approval and publisher ID before adding the official ad code. A parent/guardian must handle account eligibility where required; do not bypass age rules.
7. Android app: this is a PWA, not a signed APK/AAB. Use ANDROID_TWA_SETUP_BN.txt after the final HTTPS domain is fixed.
8. Real device/browser tests, backend tests, AdSense approval, Search Console verification and Play Store review remain external steps.

V10.2 IMPROVEMENTS
- Preserved the existing generator, calibration, saved profiles, test history, feedback, backup/restore, PWA and optional backend scaffolds.
- Expanded the searchable device model catalogue across major Android brands and Apple iPhone.
- Unknown RAM/refresh-rate values are not silently prefilled; select the actual value for the exact variant.
- Updated page title, visible version labels, canonical/SEO URLs and service-worker cache version.
- Welcome voice is no longer forced on first entry.

SENSITIVITY NOTE
All generated values are starting estimates, not verified universal settings or guaranteed results. Accuracy improves only with reliable device data and repeatable real-user test records.


V10.3 UPDATE (15 Dec 2026)
- Added brand-aware phone optimization guidance for Xiaomi/Redmi/POCO, Samsung, realme, OPPO, vivo/iQOO, Infinix, TECNO, iPhone and other Android devices.
- Added explicit DPI / Display Density safety guidance. The site does not invent a universal DPI number; keep factory/default scaling unless the user knows why they need to change it.
- Added per-brand Game Mode paths and display, battery, notification and performance checklist. Menu names can vary by OS version/region.
- Sensitivity remains a starting estimate; real accuracy requires repeated consistent in-game tests. No headshot or perfect-value guarantee.
- Updated service-worker cache version to V10.3.

V10.4 UPDATE:
- Free Fire Normal এবং Free Fire MAX-এর game selection ও calibration history আলাদা করে স্পষ্ট করা হয়েছে।
- DPI menu-তে Custom DPI field যোগ হয়েছে; এটি শুধু বর্তমান মান নথিভুক্ত করে, headshot/touch boost গণনা করে না।
- Service worker cache V10.4 করা হয়েছে।


V10.5 PLAYER FEEDBACK CALIBRATION
- Testing Database-এ ঐচ্ছিকভাবে মোট Headshot চেষ্টা ও সফলতার সংখ্যা লিখতে পারবে।
- একই device/game/weapon-এর saved test থেকে local trend summary দেখাবে।
- Free Fire Normal ও Free Fire MAX feedback আলাদা করে সংরক্ষিত হয়।
- অজানা ফোনের জন্য custom model entry আছে; সব regional variant-এর hardware specification যাচাইকৃত নয়।
- Headshot ratio শুধু self-reported practice metric; এটি sensitivity-এর কারণে হয়েছে এমন প্রমাণ বা guarantee নয়।
- Headshot ratio একা sensitivity স্বয়ংক্রিয়ভাবে বদলায় না; repeated control feedback-ই calibration insight-এর ভিত্তি।


OPTIONAL CENTRAL PLAYER FEEDBACK (V10.5)
1. Run the complete backend/SUPABASE_SCHEMA.sql in the Supabase SQL Editor (existing sync table is preserved; player_feedback table is added).
2. In Netlify Site configuration → Environment variables, add FEEDBACK_ENABLED=true.
3. Add FEEDBACK_ALLOWED_ORIGIN with the exact production site origin, e.g. https://your-site.netlify.app (no trailing slash).
4. Reuse the private SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables already needed by optional cloud sync. Never put the service-role key in site/index.html.
5. Redeploy the Git-connected Netlify site so the new netlify/functions/feedback.mjs function is published.
6. In the website, feedback stays local unless the player explicitly ticks the consent checkbox. Only device model, game, rating, result, game version and optional numeric practice counts are sent. Names, email, Gamer ID and free-text comments are not sent.

If these steps are not completed, the feedback form still saves locally and clearly reports that central submission is unavailable.


V10.6 AI PHONE SCREENSHOT SCANNER
--------------------------------
The premium scanner UI is included. It accepts About Phone (required), All Specs (optional), and Display Settings (optional) screenshots. The browser resizes images in memory before submitting them to /.netlify/functions/phone-scan. The static site does not save the selected screenshots. The configured AI provider may process/retain data under its own policies; users must consent and hide IMEI/serial/account details before upload.

To configure: set PHONE_SCAN_ALLOWED_ORIGIN to the exact production origin (for example https://your-site.netlify.app), OPENAI_API_KEY, and OPENAI_VISION_MODEL to a vision-capable model. PHONE_SCAN_ENABLED remains false by default. Before setting it true, configure durable production rate limiting / abuse protection for this endpoint. Also verify provider image-processing and retention terms. Never place API keys in site/index.html.

The scanner extracts only visible device facts. It does not determine a perfect sensitivity, DPI target, or guarantee headshots. The user must verify detected values before applying them.


V10.6.1 SCANNER UPLOAD LABELS + ACTIVATION CHECKLIST
---------------------------------------------------
UI clarification: All Specs / Device Info এবং Display Settings upload card-এ এখন দৃশ্যমান “ঐচ্ছিক · OPTIONAL” badge ও কোথা থেকে screenshot নিতে হবে তার নির্দেশনা আছে। About Phone screenshot একমাত্র required input।

AI PHONE SCANNER চালু করতে যা লাগবে (এখনো default OFF):
A. Full project GitHub-এ push করে Netlify-তে Git-connected deploy করতে হবে; শুধু site/ drag-and-drop করলে Netlify Function চলবে না।
B. Netlify → Site configuration → Environment variables-এ যোগ করো:
   - PHONE_SCAN_ALLOWED_ORIGIN = তোমার live site-এর exact origin, যেমন https://example.netlify.app (শেষে / দেবে না)
   - OPENAI_API_KEY = AI provider-এর secret API key (শুধু Netlify-তে; কাউকে/চ্যাটে দেবে না)
   - OPENAI_VISION_MODEL = তোমার API account-এ উপলভ্য image/vision input সমর্থন করে এমন model-এর সঠিক ID
   - PHONE_SCAN_ENABLED = true (শুধু নিচের নিরাপত্তা ধাপ শেষ হওয়ার পরে)
C. PHONE_SCAN_ENABLED=true করার আগে phone-scan endpoint-এ durable server-side rate limit / abuse protection বসাতে হবে এবং পরীক্ষা করতে হবে। বর্তমান function নিজে durable rate limiter implement করে না; শুধু browser-side সীমা যথেষ্ট নয়। এটি না থাকলে AI endpoint চালু কোরো না।
D. API provider-এর billing/usage limit, image input support, data retention/privacy terms যাচাই করো। API key HTML, GitHub repository বা screenshot-এ রাখবে না।
E. Environment variable পরিবর্তনের পর Netlify-তে নতুন deploy করো। এরপর About Phone + optional screenshots দিয়ে সফল/ব্যর্থ test করো।
F. Netlify Functions log-এ secret/API key বা screenshot payload print কোরো না। Production-এ error response-এ secret প্রকাশ করা যাবে না।

NEEDED FROM SITE OWNER (এখানে চ্যাটে পাঠানোর দরকার নেই):
- Live Netlify site origin (নিজের Netlify dashboard থেকে কপি করবে)
- Vision-capable API provider account ও secret key (Netlify-তে নিজে বসাবে)
- Provider-supported vision model ID
- Durable rate-limiting/abuse-protection configuration
কোনো secret key আমাকে পাঠাবে না। API key না থাকলে AI screenshot reading চালু হবে না; UI ও manual phone-entry generator চলবে।


V10.6.2 AUDIT FIXES (16 Dec 2026)
- Canonical/OG/JSON-LD, robots.txt and sitemap.xml corrected to https://babuff.netlify.app/.
- Service-worker cache version updated; 404 page added.
- See V10_6_2_AUDIT_FIXES_BN.txt for completed checks and remaining owner-side tasks.
