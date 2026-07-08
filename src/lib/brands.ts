export type Product = {
  name: string;
  detail: string;
  image?: string;
  category: string;
};

export type Brand = {
  slug: string;
  name: string;
  segment: string;
  logo: string;
  logoSize: { width: number; height: number };
  summary: string;
  description: string;
  image?: string;
  highlights: string[];
  channels?: string[];
  products: Product[];
  comparison: {
    segment: string;
    focus: string;
    channels: string;
    positioning: string;
  };
};

export const brands: Brand[] = [
  {
    slug: "fitbasics",
    name: "FitBasics",
    segment: "Health & Nutrition",
    logo: "/logos/fitbasics.png",
    logoSize: { width: 3663, height: 904 },
    summary:
      "Better-for-you breads, coffee, kombucha and functional foods — meaningful nutrition that stays convenient, accessible and genuinely enjoyable.",
    description:
      "FitBasics is Arvaana's health-focused food and beverage brand, developed for consumers seeking healthier alternatives to everyday foods. From no-maida breads to instant coffee and naturally fermented kombucha, every product is built on the same promise of practical, better-for-you nutrition.",
    image: "/images/breads/bread-hero.jpg",
    highlights: [
      "No Maida Formulations",
      "Higher Protein, Higher Fibre",
      "Better Ingredients",
      "Controlled Sugar",
      "Functional Nutrition",
      "Active Lifestyle Relevance",
    ],
    products: [
      {
        name: "The Healthy Bread Range",
        detail:
          "Whole Wheat, No-Maida Milk Bread, High-Protein, Super Multigrain, Brown Bread, Mumbai Pav and Millet Rusk — designed to deliver improved nutrition through better ingredients and cleaner, no-maida formulations.",
        image: "/images/breads/bread-hero.jpg",
        category: "Healthy Breads",
      },
      {
        name: "Instant Coffee Collection",
        detail:
          "Five flavour profiles — Plain Jane, Dark Horse, Nutty Professor, Smooth Talker and Caramel Latte — in convenient modern single-serve sachets.",
        image: "/images/coffee/assortment.jpg",
        category: "Beverages",
      },
      {
        name: "Kombucha",
        detail:
          "Naturally fermented, gut-friendly beverages in seven flavours — lightly sparkling, refreshing and crafted with live cultures.",
        image: "/images/kombucha/apple-cider.jpg",
        category: "Functional Beverages",
      },
      {
        name: "Protein Cookies",
        detail:
          "High-protein, high-fibre better-for-you snacking — next to launch from the FitBasics innovation pipeline.",
        image: "/images/lifestyle/protein-cookies.jpg",
        category: "Snacking",
      },
    ],
    comparison: {
      segment: "Health & Nutrition",
      focus: "Better-for-you breads, coffee & kombucha",
      channels: "Modern retail, kirana & e-commerce",
      positioning: "Premium health-conscious positioning",
    },
  },
  {
    slug: "ym-foods",
    name: "YM Foods",
    segment: "Mass-Market FMCG",
    logo: "/logos/ym-foods.png",
    logoSize: { width: 1024, height: 1024 },
    summary:
      "High-frequency snacks and everyday foods built for scale — the distribution engine of the group, designed for volume, velocity and broad national reach.",
    description:
      "YM Foods is Arvaana's mass-market FMCG and distribution-focused brand. Where FitBasics leads on nutrition, YM Foods is built to serve high-frequency food categories and drive deep retail penetration across modern and traditional retail.",
    image: "/images/lifestyle/ym-foods.jpg",
    highlights: ["Cookies", "Cakes", "Muffins", "Chocolates", "Chips", "Snacks"],
    channels: [
      "General Trade & Kirana",
      "Wholesale Networks",
      "Tier 2–4 Markets",
      "Modern Trade & Quick Commerce",
    ],
    products: [
      {
        name: "Everyday Snacks & Foods",
        detail:
          "Cookies, cakes, muffins, chocolates, chips and snacks — high-frequency categories built for deep retail penetration.",
        image: "/images/lifestyle/ym-foods.jpg",
        category: "Mass-Market FMCG",
      },
    ],
    comparison: {
      segment: "Distribution & Scale",
      focus: "High-frequency mass-market categories",
      channels: "General & modern trade, Tier 2–4, quick commerce",
      positioning: "The group's volume & velocity engine",
    },
  },
  {
    slug: "planbee",
    name: "PlanBee",
    segment: "Premium Natural Products",
    logo: "/logos/plan-bee.png",
    logoSize: { width: 1631, height: 711 },
    summary:
      "Pure, premium natural honey and flavoured variants — focused on purity, quality sourcing, premium packaging and flavour innovation.",
    description:
      "PlanBee is Arvaana's specialised honey and honey-based products brand. Every jar is focused on purity, quality sourcing, premium packaging and flavour innovation — positioned for premium retail, gifting and export markets.",
    image: "/images/lifestyle/plan-bee.jpg",
    highlights: [
      "Forest Honey",
      "Wild Honey",
      "Tulsi Honey",
      "Lemon Honey",
      "Multiflora Honey",
      "Flavoured Variants",
    ],
    channels: [
      "Premium Retail",
      "Hospitality & Airlines",
      "E-Commerce",
      "Corporate Gifting",
      "Export Markets",
    ],
    products: [
      {
        name: "The Honey Portfolio",
        detail:
          "Forest, Wild, Tulsi, Lemon and Multiflora honey alongside flavoured variants — pure, premium and gift-ready.",
        image: "/images/lifestyle/plan-bee.jpg",
        category: "Premium Honey",
      },
    ],
    comparison: {
      segment: "Premium Natural Products",
      focus: "Pure, premium honey portfolio",
      channels: "Premium retail, hospitality, e-commerce & export",
      positioning: "High-margin, gift & export ready",
    },
  },
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}
