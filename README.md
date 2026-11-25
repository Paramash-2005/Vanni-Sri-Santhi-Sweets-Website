# Vannai Sri Santhi Sweets & Bakery — Website

This is a normal, separated-file web project — ready to deploy as-is.

## Project structure
```
vannai-website/
├── index.html              customer-facing website
├── admin.html               editing dashboard (products, prices, photos, orders)
├── about-us.html
├── privacy-policy.html
├── terms-and-conditions.html
├── refund-policy.html
├── css/
│   ├── site.css              styles for index.html
│   ├── chat-widget.css        styles for the AI assistant widget
│   ├── admin.css               styles for admin.html
│   ├── about.css / privacy.css / terms.css / refund.css
├── js/
│   ├── site.js                 all customer site logic (products, cart, checkout)
│   ├── chat-widget.js           AI assistant widget logic
│   └── admin.js                 admin dashboard logic
├── api/                      serverless functions: chat, create-order, verify-payment, razorpay-webhook, shop-data, admin/*
├── lib/                      invoice, WhatsApp and fulfilment helpers
├── robots.txt / 404.html
└── middleware.js                password-protects admin.html (server-side, secure)
```

## Publish checklist — do these in order

### 1. Put this on GitHub (free)
1. Create a free account at github.com if you don't have one.
2. Create a new repository (e.g. `vannai-sweets-website`).
3. Upload every file and folder in this project exactly as they are — keep `api/chat.js`, `api/create-order.js`, `api/verify-payment.js` and `middleware.js` in their exact paths.

### 2. Deploy on Vercel (free)
1. Create a free account at vercel.com — sign in with GitHub, it's the easiest way.
2. Click "Add New Project", pick the repository you just created.
3. Leave all settings as default and click Deploy.
4. In under a minute you'll have a live link like `vannai-sweets-website.vercel.app` — the site is already public there.

### 3. Set your secret values
In your Vercel project: Settings → Environment Variables. Add all of these:
- `GROQ_API_KEY` — a **free** key from console.groq.com (no credit card needed) — powers the AI assistant at no cost
- `ADMIN_PASSWORD` — a password you choose, to protect admin.html (do NOT reuse a password from anywhere else)
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` — power real UPI checkout (see step 3b below)
- `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_NAME`, `WHATSAPP_INVOICE_TEMPLATE` (optional `WHATSAPP_TEMPLATE_LANG`) — WhatsApp confirmation + invoice; see `lib/whatsapp.js`
- `WHATSAPP_OWNER_PHONE` and `WHATSAPP_OWNER_TEMPLATE` — sends the owner a "new order" WhatsApp (order id, customer + phone, items, total, address) once per paid order. The template needs 5 body variables in that order; create and get it approved in Meta WhatsApp Manager (category Utility). Without a template it sends plain text, which only arrives if the owner messaged the shop number in the last 24 hours.
- **Admin popup alerts:** open admin.html and press **Enable new-order alerts** once per browser. While the page is open (even in a background tab) it checks every 60 seconds and plays a sound, shows a banner and a browser notification for each new paid order. Closed tab = no popup, so rely on the WhatsApp alert too.
- `GROQ_MODEL` (optional) — override the AI assistant model
- Store all of these only in Vercel Environment Variables; never commit them

Then redeploy: Deployments tab → latest deployment → ⋯ → Redeploy.

### 3b. Set up real UPI payments (Razorpay)
The checkout button opens a payment window where customers pay with any UPI app, scan a QR code, or type their UPI ID — the exact "UPI + scan to pay" experience you asked for. It's backed by Razorpay, a licensed Indian payment gateway (this is a real financial account, so it needs your actual business/bank details — no gateway can accept real money without that).

1. Sign up at dashboard.razorpay.com/signup. You'll need: PAN, bank account details, and basic business info (a proprietorship is fine for a shop like this).
2. Razorpay reviews and activates the account (KYC) — this can take anywhere from minutes to a couple of days.
3. Once activated: Settings → API Keys → Generate Key. Copy the **Key Id** and **Key Secret** immediately (the secret is shown only once).
4. Add them to Vercel as `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` (step 3 above), then redeploy.
5. Test with a small real payment before sharing the site publicly. Every payment is verified on the server before an order is marked "Paid" — nobody can fake a payment by clicking a button.

Until these two keys are set, the "Pay via UPI" button will show a friendly "payment gateway is not configured yet" message instead of failing silently.

**Note on `SHOP_UPI` in admin.html:** that field is now just a display value (e.g. for anyone who wants to look up your UPI handle) — it is no longer used to receive money. All real payments go through Razorpay to your KYC'd bank account above.

### 4. Check the admin page is locked
Visit `your-vercel-url.vercel.app/admin.html` — your browser should prompt for a username and password before showing anything.
- Username: `admin`
- Password: whatever you set as `ADMIN_PASSWORD`

If it loads with no prompt, STOP and don't share the site yet — it means the environment variable wasn't picked up. Re-check step 3 and redeploy.

### 5. Buy your domain and connect it
1. Buy a domain (e.g. `vannaisrisanthi.com`) from Namecheap, Hostinger, or GoDaddy — usually ₹600–1000/year.
2. In Vercel: your project → Settings → Domains → Add your domain.
3. Vercel shows 1–2 DNS records. Add them exactly as shown in your registrar's DNS settings.
4. Within a few hours your real domain points to the live site.

### 6. Fill in your real shop data
Log into `yourdomain.com/admin.html` with the password from step 3, and fill in:
- Real UPI ID (your father's), phone number, hours, since-year
- Real prices for every item
- Real photos (shop front, products, hero banner)

**About the product images:** the site ships with no stock or generated product pictures. Items show a blank slot until you upload a real photo for them through admin.html.

### 7. How orders and data are stored
- **Orders:** Razorpay is the source of truth. At checkout the customer's name, phone, address, state and items are saved as notes on the Razorpay order (private to your Razorpay account). `admin.html` → Orders reads paid orders back from Razorpay, so you see every order from any device. "Remove" in admin only hides an order from that list; the payment record stays in Razorpay.
- **After payment:** a WhatsApp confirmation and a PDF invoice are sent once per order (needs the `WHATSAPP_*` variables below). `api/razorpay-webhook.js` covers customers who close the tab after paying — add it in Razorpay → Settings → Webhooks (events `order.paid`, `payment.captured`) with secret `RAZORPAY_WEBHOOK_SECRET`.
- **Prices, products, photos:** saved in Vercel Blob (see below), shared by all visitors.
- `apps-script/Code.gs` (Google Sheets receiver) is **not used** by the site at the moment.

## Ongoing edits
To change code (not just prices/photos), edit files in your GitHub repository — Vercel automatically redeploys within a minute or two of any change.

## Photo & data storage (Vercel Blob)
Photos and edits made in admin.html are saved to Vercel Blob so **every customer** sees them.
1. Vercel dashboard → your project → **Storage** → **Create** → **Blob** → create a store (keep it in a region near you). Connect it to the project.
2. Vercel adds `BLOB_READ_WRITE_TOKEN` automatically. Never paste it into code or commit it.
3. Redeploy. Open admin.html, upload photos, press **Save All Changes**.
Notes: admin API routes (`/api/admin/*`) are protected by the same ADMIN_PASSWORD as admin.html. Only product photos, prices and shop settings are stored there. Order drafts (product lines only, no personal data) are temporary; invoice PDFs are briefly public (random URL) only so WhatsApp can download them, then deleted about 20 seconds after sending (immediately if sending fails).
No photo size or total-storage limit in the code (photos are auto-resized for fast loading; only your Vercel plan's Blob quota applies). Replacing a photo deletes the old copy automatically.
