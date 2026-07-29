import type { Faq } from "@/types/content";

export const freePosPath = "/free-pos-software";
export const freePosSignupUrl = "https://app.retailpos.biz/start-free";

export const freePosSeo = {
  title: "Free Retail POS Software for 365 Days | RetailPOS",
  description:
    "Start RetailPOS free for 365 days. Manage retail billing, products, inventory, barcodes, customers and invoices from one guided platform.",
  canonicalPath: freePosPath,
  ogImage: "/free-pos-og.svg",
} as const;

export const dayOneSteps = [
  {
    label: "Day 1",
    title: "Create your RetailPOS account",
    description: "Start from the RetailPOS application signup and create the account that will hold your business setup.",
  },
  {
    label: "Email",
    title: "Verify your email",
    description: "The current signup flow uses email verification before you continue into the account setup.",
  },
  {
    label: "Store",
    title: "Add business basics",
    description: "Prepare the business details and supported store settings RetailPOS needs to organise your workflow.",
  },
  {
    label: "Catalogue",
    title: "Add products when ready",
    description: "Build your product catalogue gradually, including item names, categories, prices and billing-ready information.",
  },
  {
    label: "Counter",
    title: "Begin using RetailPOS",
    description: "Use supported billing, customer, inventory and reporting tools as your plan and entitlement policy allow.",
  },
];

export const firstYearMilestones = [
  ["Day 1", "Prepare your account and retail settings."],
  ["Day 7", "Begin reviewing daily sales activity where billing data is available."],
  ["Day 30", "Organise products and inventory more consistently."],
  ["Day 90", "Build clearer customer and operational visibility."],
  ["Day 365", "Contact RetailPOS to understand the continuation and upgrade options available at that time."],
] as const;

export const counterCapabilities = [
  { title: "Retail billing", detail: "Create structured retail bills from one connected counter workflow." },
  { title: "Products and barcodes", detail: "Keep products searchable by item details and barcode-ready identifiers where configured." },
  { title: "Inventory visibility", detail: "Review stock information from the same operating system instead of a separate sheet." },
  { title: "Customer records", detail: "Keep customer history close to billing and follow-up workflows." },
  { title: "GST billing support", detail: "Prepare GST-related billing configuration without claiming official GSTIN verification or filing." },
  { title: "Operational reports", detail: "Use reports to review business activity from posted RetailPOS records." },
];

export const industryStories = [
  {
    name: "Fashion and Apparel",
    categories: ["Shirts", "Denim", "Footwear", "Accessories"],
    copy: "Organise products, billing, customers and barcode-led counter work for apparel and lifestyle retail.",
    highlights: ["Product categories", "Barcode billing", "Customer records", "Inventory visibility"],
  },
  {
    name: "Grocery and Supermarket",
    categories: ["Staples", "Snacks", "Home care", "Fresh stock"],
    copy: "Support fast product lookup, structured billing and stock visibility for everyday retail counters.",
    highlights: ["Fast lookup", "Barcode-oriented billing", "Inventory visibility", "Daily sales activity"],
  },
  {
    name: "Electronics",
    categories: ["Mobiles", "Accessories", "Chargers", "Audio"],
    copy: "Keep product catalogue, billing, customer and invoice records together for electronics retail.",
    highlights: ["Catalogue control", "Invoice records", "Customer history", "Accessory billing"],
  },
  {
    name: "Pharmacy",
    categories: ["Medicines", "Wellness", "Personal care", "Healthcare retail"],
    copy: "Use RetailPOS for structured retail billing and product organisation while confirming pharmacy-specific rollout details with the team.",
    highlights: ["Billing support", "Product information", "GST-related fields", "Operational reports"],
  },
  {
    name: "Jewellery",
    categories: ["Rings", "Chains", "Coins", "Accessories"],
    copy: "Organise item-led retail billing, stock control and customer records where your selected plan supports the workflow.",
    highlights: ["Item records", "Billing", "Stock control", "Customer history"],
  },
  {
    name: "General Retail",
    categories: ["Products", "Billing", "Customers", "Reports"],
    copy: "Start with the foundations most retail shops need: products, billing, inventory visibility and operating reports.",
    highlights: ["Products", "Billing", "Inventory", "Reports"],
  },
];

export const featureAvailability = [
  { feature: "Retail billing", status: "Included", note: "Available as a core RetailPOS workflow subject to account setup." },
  { feature: "GST billing support", status: "Included", note: "Supports GST-related billing configuration; it does not officially verify GSTIN or file returns." },
  { feature: "Product management", status: "Included", note: "Create and organise products as supported by the active plan." },
  { feature: "Inventory", status: "Limited by plan", note: "Inventory depth and usage depend on the selected plan and entitlement policy." },
  { feature: "Barcode billing", status: "Limited by plan", note: "Barcode-led billing is available where product and counter configuration support it." },
  { feature: "Customer management", status: "Included", note: "Keep customer records connected with supported sales workflows." },
  { feature: "Invoice designs", status: "Available on eligible plans", note: "Invoice design options depend on current plan capabilities." },
  { feature: "Email invoice delivery", status: "Available on eligible plans", note: "Delivery options depend on configured email and eligible account features." },
  { feature: "Reports", status: "Limited by plan", note: "Reports depend on posted business activity and active entitlements." },
  { feature: "Store setup assistance", status: "Included", note: "Guided setup language refers to product guidance, not automatic AI configuration." },
  { feature: "Multi-outlet", status: "Available based on plan and rollout status", note: "Confirm current availability with RetailPOS before planning a rollout." },
  { feature: "Product spreadsheet import", status: "Available based on rollout status", note: "Do not assume Excel or CSV upload is enabled until RetailPOS confirms it for your account." },
];

export const freePosFaqs: Faq[] = [
  {
    question: "What is RetailPOS Free 365?",
    answer:
      "RetailPOS Free 365 is an entry plan intended to help retailers begin using RetailPOS for supported billing and retail operations for 365 days.",
  },
  {
    question: "Is RetailPOS free for the full 365 days?",
    answer:
      "The Free 365 offer is presented as a 365-day entry plan. Features, usage limits and continuation options depend on the selected plan and current RetailPOS entitlement policy.",
  },
  {
    question: "Is a credit or debit card required to sign up?",
    answer:
      "The marketing site does not publish a card requirement for Free 365. Use the signup application or contact RetailPOS for the current account policy.",
  },
  {
    question: "How is my email verified?",
    answer:
      "The current signup path uses email verification. Mobile OTP is not advertised here as a general signup method.",
  },
  {
    question: "Can RetailPOS support GST billing?",
    answer:
      "RetailPOS supports GST-related billing configuration and invoice workflows. It should not be treated as official GSTIN verification or automatic GST filing.",
  },
  {
    question: "Can I use a barcode scanner?",
    answer:
      "RetailPOS supports barcode-oriented retail billing where the product catalogue and counter setup are configured for it.",
  },
  {
    question: "Can I print thermal and A4 invoices?",
    answer:
      "RetailPOS supports retail invoice workflows. Confirm the current print formats and device setup with RetailPOS for your store before purchase decisions.",
  },
  {
    question: "Can I add products after signup?",
    answer:
      "Yes. You can add and organise products as part of setting up your RetailPOS account, subject to the active plan and entitlement policy.",
  },
  {
    question: "Can I upload products from Excel or CSV?",
    answer:
      "Do not assume Excel or CSV product upload is enabled until RetailPOS confirms it for your account. Product import availability depends on rollout status.",
  },
  {
    question: "Is Multi-Outlet included?",
    answer:
      "Multi-outlet capability depends on plan eligibility and rollout status. Contact RetailPOS to confirm current availability for your business.",
  },
  {
    question: "What happens after the Free 365 period?",
    answer:
      "Contact RetailPOS to understand the currently available continuation and upgrade options. This page does not define automatic billing, renewal or deletion rules.",
  },
  {
    question: "How can I contact RetailPOS support?",
    answer:
      "Use the contact page, book a demo, or message RetailPOS on the official India, Malaysia or Singapore WhatsApp numbers shown on this website.",
  },
];
