import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const route = "/free-pos-software";
const appSignup = "https://app.retailpos.biz/start-free";

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const page = read("src/app/free-pos-software/page.tsx");
const data = read("src/data/free-pos-software.ts");
const sitemap = read("src/app/sitemap.ts");
const ctas = read("src/data/ctas.ts");
const navigation = read("src/data/navigation.ts");
const header = read("src/components/layout/Header.tsx");
const mobileNav = read("src/components/layout/MobileNav.tsx");
const home = read("src/app/page.tsx");
const homeHero = read("src/components/sections/home/Hero.tsx");
const homePromo = read("src/components/sections/home/FreePosPromo.tsx");
const pricing = read("src/app/pricing/page.tsx");
const products = read("src/app/products/page.tsx");
const industries = read("src/app/industries/page.tsx");
const inlineCta = read("src/components/marketing/FreePosInlineCta.tsx");
const docs = read("docs/free-pos-software-landing.md");

assert(data.includes(`freePosPath = "${route}"`), "Free POS route must be centralized in data.");
assert(data.includes(`freePosSignupUrl = "${appSignup}"`), "Signup URL must be exact and centralized.");
assert(page.includes("Free Retail POS Software") && page.includes("for 365 Days"), "Landing page must render the target H1 phrase.");
assert(page.includes("buildMetadataWithCms") && page.includes("faqJsonLd") && page.includes("breadcrumbJsonLd"), "Landing page must use existing SEO helpers and JSON-LD.");
assert(sitemap.includes(route), "Sitemap must include the Free POS route.");

assert(ctas.includes("freePos"), "Primary CTA registry must include Free POS.");
assert(navigation.includes("Free POS") && navigation.includes("Free POS Software"), "Navigation/footer registry must include Free POS links.");
assert(header.includes("primaryCtas.freePos.href"), "Desktop header must expose the Free POS CTA.");
assert(mobileNav.includes("primaryCtas.freePos.href"), "Mobile sticky CTA must expose the Free POS CTA.");
assert(home.includes("FreePosPromo"), "Homepage must include the Free POS promo section.");
assert(homeHero.includes("Free POS 365"), "Homepage hero must link to the Free POS journey.");
assert(homePromo.includes("RetailPOS Free 365"), "Homepage promo must mention RetailPOS Free 365.");
assert(pricing.includes("Explore Free POS"), "Pricing page must link to the Free POS journey.");
assert(products.includes("FreePosInlineCta"), "Products hub must link to the Free POS journey.");
assert(industries.includes("FreePosInlineCta"), "Industries hub must link to the Free POS journey.");
assert(inlineCta.includes(route), "Reusable Free POS CTA must point to the internal route.");

[
  ["src/data/navigation.ts", navigation],
  ["src/components/layout/Header.tsx", header],
  ["src/components/layout/MobileNav.tsx", mobileNav],
  ["src/components/sections/home/Hero.tsx", homeHero],
  ["src/components/sections/home/FreePosPromo.tsx", homePromo],
  ["src/app/pricing/page.tsx", pricing],
  ["src/app/products/page.tsx", products],
  ["src/app/industries/page.tsx", industries],
].forEach(([path, source]) => {
  assert(!source.includes(appSignup), `${path} must link internally instead of directly to the app signup URL.`);
});

[
  "No fake client names",
  "No official GSTIN verification claim",
  "No automatic GST filing claim",
  "No mobile OTP signup claim",
].forEach((rule) => {
  assert(docs.includes(rule), `Documentation must preserve truth boundary: ${rule}`);
});

console.log("Free POS landing verification passed.");
