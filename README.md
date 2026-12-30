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


