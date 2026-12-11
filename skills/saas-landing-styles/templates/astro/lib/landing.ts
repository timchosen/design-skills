/**
 * Homepage content shared by every design-lab variant (/lab/*), so the
 * variants differ only in design. Keep it in step with the live homepage.
 */
import { MIGRATION, PLANS, contactHref, usd } from "./plans";
import { SOFTWARE_VERSION } from "./site";

const hostedFrom = usd(Math.min(...PLANS.map((p) => p.monthly)));
const freePlans = PLANS.filter((p) => MIGRATION.freeOnAnnual.includes(p.id))
  .map((p) => p.name)
  .join(" or ");

export const NAV = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Migration", href: "/migration" },
  { label: "Docs", href: "/docs/getting-started" },
];

export const HERO = {
  /** Small line inside the H1, kept for search. */
  kicker: "DashCommerce: the complete commerce plugin for EmDash",
  title: "Sell online from a store you own.",
  /** The words a variant may highlight inside the title. */
  highlight: "you own",
  lede: "One open-source plugin turns your Astro and EmDash site into a full store: products, checkout, subscriptions and marketplace payouts, with no platform fee. Run it yourself for free, or let us host it for you.",
  primary: { label: "Get started", href: "/pricing" },
  secondary: { label: "Self-host for free", href: "/docs/getting-started" },
  note: `Hosted plans from ${hostedFrom}/month. No fee on your sales, on any plan.`,
  announcement: "Hosted plans are in early access",
};

export const STATS = [
  { k: "0%", v: "platform fee on your sales" },
  { k: "6", v: "product types built in" },
  { k: "8+", v: "currencies at checkout" },
  { k: "MIT", v: "open-source licence" },
];

export const CHIPS = [
  "Products & variants",
  "Checkout",
  "Subscriptions",
  "Digital downloads",
  "Marketplaces",
  "Multi-currency",
  "Coupons",
  "Shipping & tax",
  "Reviews",
  "Abandoned-cart emails",
  "Refunds",
  "Inventory",
];

export const FEATURES_INTRO = {
  eyebrow: "Built in",
  title: "Everything your store needs, in one place.",
  text: "One EmDash commerce plugin, with no extensions to shop for and no add-ons to renew. Checkout, subscriptions, marketplaces and reporting are built in.",
};

export const FEATURES = [
  {
    id: "checkout",
    eyebrow: "Checkout",
    title: "A fast checkout, ready on day one",
    text: "Cards, Apple Pay, Google Pay and Link through your own Stripe account, with 3D Secure handled. Stripe-hosted or on your own page.",
  },
  {
    id: "reports",
    eyebrow: "Reports",
    title: "Know what's selling",
    text: "Revenue, top products, best customers and recurring revenue in the admin, in every currency you sell in.",
  },
  {
    id: "subscriptions",
    eyebrow: "Subscriptions",
    title: "Recurring revenue that runs itself",
    text: "Trials, upgrades, pause and resume, failed-payment emails and a customer portal, on Stripe Subscriptions.",
  },
  {
    id: "marketplaces",
    eyebrow: "Marketplaces",
    title: "Pay every vendor automatically",
    text: "Invite vendors, split each order and send payouts through Stripe Connect, with your platform fee taken on the way.",
  },
];

export const SUBS = [
  { n: "Coffee Club", d: "Renews 1 Dec", s: "Active" },
  { n: "Studio Pass", d: "Trial ends in 3 days", s: "Trial" },
  { n: "Print Club", d: "Payment retrying", s: "Past due" },
];

export const BARS = [38, 52, 44, 61, 57, 72, 66, 84, 78, 92, 88, 100];

export const MIGRATE = {
  eyebrow: "Moving from WooCommerce?",
  title: "Bring the store you already have.",
  text: "We move your products, customers, orders, coupons and subscriptions, rebuild your storefront with your branding and switch your domain over, with no downtime.",
  moves: MIGRATION.moves.slice(0, 5).map((m) => m.split(":")[0]),
  primary: { label: "See the migration service", href: "/migration" },
  secondary: { label: "Do it yourself", href: "/migrate/woocommerce" },
  note: `${MIGRATION.priceLabel} fixed, free with ${freePlans} on annual billing.`,
};

export const STEPS = [
  { n: "1", t: "Choose how to run it", d: "Self-host for free on Cloudflare, Vercel or any Node host, or pick a hosted plan and let us run it." },
  { n: "2", t: "Add products, connect Stripe", d: "Import your catalogue or add products in the admin, then paste your Stripe keys. Payments go to your account." },
  { n: "3", t: "Take your first order", d: "Your storefront is live with checkout, receipts and stock tracking. Add subscriptions or vendors when you need them." },
];

export const USES = [
  { t: "Physical products", d: "Variants, stock, shipping zones and tax.", href: "/templates", tag: "Shops" },
  { t: "Subscriptions", d: "Boxes, memberships and SaaS billing.", href: "/for/saas-subscriptions", tag: "Recurring" },
  { t: "Digital downloads", d: "Ebooks, courses, software and licences.", href: "/for/digital-downloads", tag: "Instant delivery" },
  { t: "Marketplaces", d: "Many vendors, one checkout, automatic payouts.", href: "/for/marketplaces", tag: "Multi-vendor" },
];

export const DEV = {
  eyebrow: "For developers",
  title: "An EmDash plugin, typed from storefront to admin.",
  text: "Add the @dashcommerce/core plugin to an Astro and EmDash site, or scaffold a full storefront in one command. MIT licensed, edge-native, and runs on Cloudflare Workers, Vercel or any Node host.",
  primary: { label: "Read the docs", href: "/docs/getting-started" },
  secondary: { label: "View on GitHub", href: "https://github.com/emdashCommerce/dashcommerce" },
  install: "npm create @dashcommerce@latest",
  code: [
    { c: "# a full storefront in one command" },
    { p: "$", t: "npm create @dashcommerce@latest" },
    { p: "$", t: "cd your-shop && bun run bootstrap" },
    { p: "$", t: "bun run dev" },
    { c: "// or add it to an existing site" },
    { t: 'import { dashcommerce } from "@dashcommerce/core";' },
    { t: "emdash({ plugins: [dashcommerce()] });" },
  ] as { c?: string; p?: string; t?: string }[],
  version: SOFTWARE_VERSION,
};

export const PRICING = {
  eyebrow: "Pricing",
  title: "Free to run yourself. Hosted when you'd rather not.",
  text: "Every plan has every feature, and there's no fee on your sales. Hosted plans add hosting, backups, updates and support.",
  self: { name: "Self-hosted", price: "$0", note: "MIT, forever", href: "/docs/getting-started", cta: "Read the docs" },
  plans: PLANS.map((p) => ({
    id: p.id,
    name: p.name,
    price: usd(p.monthly),
    note: p.tagline,
    featured: !!p.featured,
    limits: p.limits.slice(0, 3),
    href: contactHref("hosted", { plan: p.id }),
    cta: "Talk to us",
  })),
  more: { label: "Compare plans", href: "/pricing" },
};

export const FAQS = [
  { q: "Is DashCommerce free?", a: `Yes. @dashcommerce/core and DashCommerce Lite are MIT-licensed and charge no platform fee. You pay Stripe's processing fee directly to Stripe. Hosted plans start at ${hostedFrom}/month.` },
  { q: "How do I install it?", a: "Run npm create @dashcommerce@latest. It scaffolds a full storefront with products, cart, checkout, admin and Stripe test keys in about ten minutes." },
  { q: "Does it support subscriptions?", a: "Yes. Stripe Subscriptions with trials, sign-up fees, proration, dunning emails, pause and resume, and a customer portal." },
  { q: "Can I run a marketplace?", a: "Yes. Stripe Connect is built in: vendor invites, split payments and a configurable platform fee." },
  { q: "Can you move my WooCommerce store?", a: `Yes. We move products, customers, orders, coupons and subscriptions for a fixed ${MIGRATION.priceLabel}, free with ${freePlans} on annual billing.` },
  { q: "Who owns the Stripe account?", a: "You do. Payments go straight to your account. DashCommerce is not a merchant of record and takes nothing from your sales." },
];

export const CLOSING = {
  title: "Open your store this week.",
  text: "Free to run yourself, or hosted for you. Every feature on every plan.",
  primary: HERO.primary,
  secondary: { label: "Talk to us", href: contactHref("general") },
};

export const FOOTER = [
  { h: "Product", links: [["Features", "#features"], ["Pricing", "/pricing"], ["Migration", "/migration"], ["Templates", "/templates"]] },
  { h: "Developers", links: [["Docs", "/docs/getting-started"], ["GitHub", "https://github.com/emdashCommerce/dashcommerce"], ["Live demo", "https://demo.dashcommerce.dev"]] },
  { h: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Privacy", "/privacy"]] },
] as { h: string; links: [string, string][] }[];

/** Splits the hero title around the highlighted words. */
export function titleParts(): [string, string, string] {
  const i = HERO.title.indexOf(HERO.highlight);
  return [HERO.title.slice(0, i), HERO.highlight, HERO.title.slice(i + HERO.highlight.length)];
}
