import { formatPrice } from "./format";
import type { Coupon } from "./types";

export const brand = {
  name: "Narvya Jewellers",
  shortName: "Narvya",
  logo: "/brand/logo.jpg",
  description:
    "Narvya Jewellers designs jewellery for days you want to feel composed and evenings you want to remember.",
  seoDescription:
    "Narvya Jewellers is the official store for earrings, necklaces, rings, bangles, mangalsutra, and gifts.",
  /** Names people type when they look for the brand. Used in titles and structured data. */
  searchNames: ["Narvya Jewellers", "Narvya", "NARVYA JEWELLERS", "Narvya jewellery"],
};

export const shipping = {
  label: "Standard delivery",
  fee: 149,
  freeAbove: 2999,
};

export const coupons: Coupon[] = [
  {
    code: "NARVYA10",
    type: "percent",
    value: 10,
    minSubtotal: 1999,
    description: "10% off when the bag is ₹1,999 or more",
  },
];

/** Replace these with the studio's real details before launch. */
export const contact = {
  email: "hello@narvyajewellers.com",
  phone: "",
  address: "Studio address to be announced",
  city: "India",
  hours: "Write to the studio for visiting hours.",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
};

/** Public site. Override with NEXT_PUBLIC_SITE_URL only for a different domain. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://narvya.in").replace(/\/$/, "");

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteUrl}/`).toString();
}

export function getAnnouncements() {
  return [
    "Welcome to Narvya Jewellers",
    "Selected pieces are listed below their original price",
    `Complimentary shipping on orders above ${formatPrice(shipping.freeAbove)}`,
    "Discover your everyday luxury",
  ];
}

export const promotion = {
  enabled: true,
  eyebrow: "Selected offers",
  title: "More Beauty. More Reasons to Shine.",
  description: "Explore pieces currently listed below their original price.",
  cta: "Shop Offers",
  href: "/collections/offers",
  image: "/images/necklace-2.jpg",
  imageAlt: "A gold-coloured necklace with red stones and a matching pair of earrings",
};

export const story = {
  eyebrow: "The house",
  title: "More Than Jewellery. A Reflection of You.",
  paragraphs: [
    "Narvya designs jewellery for a life that moves between ordinary hours and occasions worth remembering. Proportion, light, and the way a piece sits when you wear it guide every silhouette.",
    "Find a hoop for a Tuesday, a set for a wedding week, or a gift that feels personal. We publish the design, the price, and the details we can stand behind. Material claims stay unpublished until they are verified.",
  ],
  image: "/images/story.jpg",
  imageAlt: "Fine necklaces hanging in a row, in gold and silver colours",
};

export const whyNarvya = [
  {
    title: "Elegant Designs",
    body: "Silhouettes composed with balance and a quiet sense of occasion, from a single hoop to a wedding set.",
  },
  {
    title: "Quality-Focused Craftsmanship",
    body: "Each design is developed with care for finish, comfort, and how it feels when worn. Specific material claims are added only when verified.",
  },
  {
    title: "Secure Shopping",
    body: "Checkout is prepared for Razorpay and cash on delivery. A payment is taken only after it is verified on the server.",
  },
  {
    title: "Customer Support",
    body: "Questions about a piece, a size, or an order can be sent from the contact page.",
  },
];

export const sampleStories = [
  {
    id: "sample-1",
    quote: "I wanted something I could wear with a white shirt and also with a wedding sari. The hoop felt like that piece.",
    attribution: "Sample reviewer",
  },
  {
    id: "sample-2",
    quote: "The set looked considered rather than loud. It is the kind of jewellery I would keep for celebrations.",
    attribution: "Sample reviewer",
  },
  {
    id: "sample-3",
    quote: "I bought a small pendant as a gift. The page told me the price clearly, and that was enough.",
    attribution: "Sample reviewer",
  },
];

export const gallery = [
  { src: "/images/bridal-3.jpg", alt: "A woman wearing a maang tikka, jhumkas, and a pearl choker" },
  { src: "/images/bangles-1.jpg", alt: "Gold-coloured bangles worn with a red and yellow sari" },
  { src: "/images/necklace-2.jpg", alt: "A gold-coloured necklace and matching earrings with red stones" },
  { src: "/images/hero.jpg", alt: "Twisted gold-coloured hoop earrings in daylight" },
  { src: "/images/kundan.jpg", alt: "A wide collar necklace of red and clear stones" },
  { src: "/images/set.jpg", alt: "Two fine necklaces worn with a white shirt" },
];

export const popularSearches = ["Hoops", "Pearl", "Wedding", "Bangles", "Mangalsutra", "Rings"];

export const careNotes = [
  "Wipe pieces with a soft dry cloth after you wear them.",
  "Store each piece separately so stones and surfaces do not scratch.",
  "Keep jewellery away from perfume, lotion, and water.",
  "These are general care notes, not a guarantee for a specific material.",
];

export const paymentMarks = ["UPI", "Visa", "Mastercard", "RuPay", "COD"];

export type Policy = {
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const policies: Record<"shipping" | "returns" | "privacy" | "terms", Policy> = {
  shipping: {
    title: "Shipping Policy",
    description: "How delivery charges work on Narvya Jewellers.",
    updated: "29 November 2026",
    sections: [
      {
        heading: "Where we deliver",
        paragraphs: [
          "The storefront is prepared for delivery addresses across India. A dispatch date is confirmed only once order fulfilment is connected. This page does not promise a delivery day.",
        ],
      },
      {
        heading: "Charges",
        paragraphs: [
          `${shipping.label} is ${formatPrice(shipping.fee)}. It becomes complimentary when the total after any coupon is ${formatPrice(shipping.freeAbove)} or more.`,
          "The bag and the checkout show the same shipping figure, taken from this rule.",
        ],
      },
      {
        heading: "Address details",
        paragraphs: [
          "Please share a complete address, city, state, and a six-digit PIN code. If a detail is missing, the order cannot be handed to a courier even after payments are enabled.",
        ],
      },
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    description: "How returns are intended to work once orders are fulfilled.",
    updated: "29 November 2026",
    sections: [
      {
        heading: "Return window",
        paragraphs: [
          "Once fulfilment is active, unworn pieces in their original packing may be returned within 7 days of delivery. Pieces that show wear, or that are missing parts shown at purchase, are not eligible.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Approved refunds are sent to the original payment method after the piece is received and checked. Cash on delivery refunds, when that method is live, are paid back by the method agreed at the time of the return.",
          "No return is processed from this preview, because orders are not created until payments are verified on the server.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "How this Narvya Jewellers website handles information.",
    updated: "29 November 2026",
    sections: [
      {
        heading: "What stays on your device",
        paragraphs: [
          "Your bag, wishlist, recently viewed pieces, and recent searches are stored in this browser so they are still here when you return. Clearing the browser data removes them. They are not sent to a Narvya server.",
        ],
      },
      {
        heading: "Forms",
        paragraphs: [
          "The contact form does not deliver a message until an email service is connected. Checkout does not create an order or take a payment until server-side verification is enabled. Please do not submit passwords. This site does not ask for one.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "When Razorpay is enabled, payment details are handled by Razorpay under their own policy. Narvya should not store card numbers. That integration is not active in this build.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description: "The terms for using the Narvya Jewellers website.",
    updated: "29 November 2026",
    sections: [
      {
        heading: "The website",
        paragraphs: [
          "This website presents the Narvya Jewellers collection. Prices are in Indian rupees. A price on a product page is the selling price. When an original price is also shown, the selling price is lower. Those figures come from the catalogue, not from a sitewide discount.",
        ],
      },
      {
        heading: "Orders",
        paragraphs: [
          "Submitting checkout does not place an order and does not take money until a verified payment flow is switched on. Stock shown on the site is catalogue stock for this demo and should be connected to a live inventory source before launch.",
        ],
      },
      {
        heading: "Use of the site",
        paragraphs: [
          "You may browse the collection for personal shopping. You may not copy the brand mark, product descriptions, or photographs for your own commercial use. These terms are governed by the laws of India.",
        ],
      },
    ],
  },
};

export const faqs = [
  {
    question: "When is shipping complimentary?",
    answer: `${shipping.label} is ${formatPrice(shipping.fee)}. It is complimentary when the bag, after any coupon, is ${formatPrice(shipping.freeAbove)} or more.`,
  },
  {
    question: "How long does delivery take?",
    answer:
      "A dispatch time will be confirmed when fulfilment is connected. The site does not promise a delivery date today.",
  },
  {
    question: "Can I return a piece?",
    answer:
      "The intended window is 7 days from delivery for unworn pieces in their original packing, once orders are actually being fulfilled. Returns are not processed in this preview because no order is created.",
  },
  {
    question: "How do I choose a size?",
    answer:
      "Rings can be chosen in sizes 8, 10, 12, 14, and 16. Bangles can be chosen in 2.4, 2.6, and 2.8. The size guide on each product page explains how to measure. If you are unsure, write to the studio before you buy.",
  },
  {
    question: "Are the prices the ones I pay for the piece?",
    answer:
      "The selling price is the figure charged for the piece. Shipping is added in the bag unless the order qualifies for complimentary delivery. A coupon applies only when its conditions are met.",
  },
  {
    question: "Which payments can I use?",
    answer:
      "Razorpay and cash on delivery are prepared in the checkout. Neither takes a payment until server-side verification is enabled. The checkout screen will say so, and it will not show a false order confirmation.",
  },
  {
    question: "How do I track an order?",
    answer:
      "The track-order page is ready for an order number and mobile number. It cannot look up an order until orders are stored. No status is invented.",
  },
  {
    question: "Do you publish metal purity or stone grades?",
    answer:
      "Only when that information has been verified for the piece. Until then, the product page describes the design, colour, price, and size options, and says that material details are not yet published.",
  },
  {
    question: "Can I save pieces for later?",
    answer: "Yes. The wishlist is kept in this browser. You can move a saved piece into your bag at any time.",
  },
  {
    question: "Can I visit the studio?",
    answer: "A studio address has not been published yet. Use the contact page when you want to write to Narvya.",
  },
];
