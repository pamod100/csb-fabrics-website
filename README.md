# CSB Fabrics — Online Store Demo

An original responsive Next.js storefront concept for CSB Fabrics / CSB Cut Piece Center, developed for demonstration by Dopmin Technologies.

**This is a standalone website demo, not the existing desktop POS/ERP application.**

## Run locally

Open the `csb-fabrics-storefront` folder in VS Code. Use Node.js 20.9+ (a supported LTS version is recommended).

```bash
npm ci
npm run dev
```

Visit http://localhost:3000.

To check and preview a production build:

```bash
npm run build
npm run typecheck
npm start
```

## Deploy to Vercel

1. Create a new GitHub repository for this website, separate from the POS repository.
2. In the project folder (the folder that contains package.json), run:

```bash
git init
git add .
git commit -m "Initial CSB Fabrics storefront demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/csb-fabrics-storefront.git
git push -u origin main
```

3. In Vercel, import the new GitHub repository as a new project.
4. Select the Next.js framework preset. Use the default build/install commands and the project root as the root directory.
5. Deploy. No API keys or database connection strings are required for this demo.

## Demo features

- Fabric collection browsing and product search.
- Filters by fabric type, colour, pattern and length unit (metres or yards).
- Product detail previews, sample SKU, sample stock and price.
- Select and update quantities in half-unit steps, with automatic line totals and subtotal.
- Save fabrics to a wishlist and manage the shopping basket.
- Checkout details for delivery or store pickup; order enquiry confirmation.
- Download the order as JSON or open an optional WhatsApp enquiry with the order details.
- Order history, basket and wishlist persisted in browser local storage.
- Mobile-friendly menu and filters.

## Branding and catalogue

The site uses the original CSB Fabrics logo supplied with the previous POS project and the store's existing business details:

- CSB Cut Piece Center / CSB Fabrics
- Main Street, Godakawela 70160, Sri Lanka
- Phone / WhatsApp: 076 051 7843
- Facebook: https://web.facebook.com/profile.php?id=100062944644181

Edit store details and the sample catalogue in `lib/catalog.ts`. Logo files and illustrative, AI-generated textile images are in `public/images`. The textile images do not represent verified actual CSB inventory. Local Bodoni Moda and DM Sans font files and their licenses are in `public/fonts`.

The storefront is an original visual design inspired by common shopping patterns at Mood Fabrics, Global Fabric Wholesale and Minerva.

## Important limitations

This is a demo. All listed prices, stock quantities, SKUs and fabric specifications are illustrative. No payment is collected. Orders are prepared as local draft enquiries; they are not submitted to the store automatically, do not reserve or deduct real stock, and are not synchronized with the existing POS. Clicking the optional WhatsApp link opens a prefilled message, which the visitor must choose to send. Delivery charges and actual stock and prices must be confirmed by the store.

Data is saved only in the current browser; order history is not a customer account and does not sync across devices. Use fictional customer details for demo testing. Do not use this prototype as a production checkout.

## Recommended production integration

Use a separate secured backend API, not a public database connection, to connect the website to the shop's existing C# / EF Core / MySQL POS. Match SKU and unit, validate decimal quantities and current prices, reserve stock atomically when appropriate, create order records, manage payment/fulfilment statuses, and handle permissions and customer privacy. Use server-side order validation, authentication and durable order storage. The demo JSON export is a proposed interchange format, not a working POS import feature.
