# Crown Textiles

Crown Textiles is a responsive Next.js website for a fabric manufacturer supplying cotton, khadi, linen, flex, DTRT cotton, suiting and shirting fabrics across India.

The site presents fabric and garment collections, provides product and order details, and directs enquiries to WhatsApp or Instagram.

## Features

- Responsive homepage and about page
- Fabric catalogue with category cards and product image sliders
- Wholesale and bulk-order enquiry links
- WhatsApp and Instagram contact options
- Published-product content loaded through v0 CMS
- Static fallback catalogue for product data
- Responsive navigation and animated sections
- Vercel Analytics in production

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React
- v0 CMS
- pnpm

## Getting Started

### Prerequisites

- Node.js
- pnpm

Install pnpm if it is not already available:

```bash
corepack enable
corepack prepare pnpm@12.3.4 --activate
```

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open `http://localhost:3000` in a browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Vercel will detect Next.js and use `pnpm build`.
4. Deploy with the default framework settings.

No environment variables are required for the included local catalogue and CMS configuration.

Do not commit GitHub tokens or other credentials. Revoke any token that may have been exposed and create a new credential if repository access is needed.

## Project Structure

```text
app/             Next.js routes and global styles
components/      Reusable page sections and UI components
data/            Product catalogue and site contact configuration
lib/             CMS integration
public/images/   Logos, collection images and product assets
```

## Configuration

Update [data/site-config.ts](data/site-config.ts) to change the phone number, WhatsApp number, Instagram profile, address or logo paths.

Update [data/products.ts](data/products.ts) to edit the local product catalogue. Keep product image paths under `public/images/`.

CMS collection settings are defined in [v0-cms.config.ts](v0-cms.config.ts). Published CMS entries are merged with the local catalogue on the homepage, with entries sharing the same product name taking precedence.
