export type ProductItem = {
  name: string;
  tag: string;
  image?: string;
  brand: string;
};

export type ProductGroup = {
  title: string;
  brandSlug: string;
  intro: string;
  items: ProductItem[];
};

export const productGroups: ProductGroup[] = [
  {
    title: "The Healthy Bread Range",
    brandSlug: "fitbasics",
    intro:
      "Designed to deliver improved nutrition versus conventional bakery products — through better ingredients and cleaner, no-maida formulations.",
    items: [
      {
        name: "Whole Wheat",
        tag: "Zero Maida",
        image: "/images/breads/whole-wheat.jpg",
        brand: "FitBasics",
      },
      {
        name: "No-Maida Milk Bread",
        tag: "Soft & Wholesome",
        image: "/images/breads/milk-bread.jpg",
        brand: "FitBasics",
      },
      {
        name: "High-Protein Bread",
        tag: "54g Protein · No Maida",
        image: "/images/breads/high-protein.jpg",
        brand: "FitBasics",
      },
      {
        name: "Super Multigrain",
        tag: "No Maida · High Fibre",
        image: "/images/breads/multigrain.jpg",
        brand: "FitBasics",
      },
      {
        name: "Brown Bread",
        tag: "Everyday Fibre",
        image: "/images/breads/brown-bread.jpg",
        brand: "FitBasics",
      },
      {
        name: "Mumbai Pav",
        tag: "No Maida",
        image: "/images/breads/mumbai-pav.jpg",
        brand: "FitBasics",
      },
      {
        name: "Millet Rusk",
        tag: "Baked · Crunchy",
        image: "/images/breads/millet-rusk.jpg",
        brand: "FitBasics",
      },
    ],
  },
  {
    title: "Instant Coffee Collection",
    brandSlug: "fitbasics",
    intro:
      "Premium instant coffee, ready in moments, in modern single-serve sachets — convenience without compromising on flavour.",
    items: [
      {
        name: "Plain Jane",
        tag: "Instant Coffee",
        image: "/images/coffee/plain-jane.png",
        brand: "FitBasics",
      },
      {
        name: "Dark Horse",
        tag: "Instant Coffee",
        image: "/images/coffee/dark-horse.png",
        brand: "FitBasics",
      },
      {
        name: "Nutty Professor",
        tag: "Instant Coffee",
        image: "/images/coffee/nutty-professor.png",
        brand: "FitBasics",
      },
      {
        name: "Smooth Talker",
        tag: "Instant Coffee",
        image: "/images/coffee/smooth-talker.png",
        brand: "FitBasics",
      },
      {
        name: "Caramel Latte",
        tag: "Instant Coffee",
        image: "/images/coffee/caramel-latte.png",
        brand: "FitBasics",
      },
    ],
  },
  {
    title: "Kombucha",
    brandSlug: "fitbasics",
    intro:
      "Naturally fermented, probiotic-rich and gut-friendly — traditional fermentation meets modern, wellness-focused consumption.",
    items: [
      {
        name: "Apple Cider",
        tag: "Kombucha",
        image: "/images/kombucha/apple-cider.jpg",
        brand: "FitBasics",
      },
      {
        name: "Mango Cider",
        tag: "Kombucha",
        image: "/images/kombucha/mango-cider.jpg",
        brand: "FitBasics",
      },
      {
        name: "Rose Hibiscus",
        tag: "Kombucha",
        image: "/images/kombucha/rose-hibiscus.jpg",
        brand: "FitBasics",
      },
      {
        name: "Jamun Mint",
        tag: "Kombucha",
        image: "/images/kombucha/jamun-mint.jpg",
        brand: "FitBasics",
      },
      {
        name: "Ginger Lemon",
        tag: "Kombucha",
        image: "/images/kombucha/ginger-lemon.jpg",
        brand: "FitBasics",
      },
      {
        name: "Blueberry Tulsi",
        tag: "Kombucha",
        image: "/images/kombucha/blueberry-tulsi.jpg",
        brand: "FitBasics",
      },
      {
        name: "Pineapple Mint",
        tag: "Kombucha",
        image: "/images/kombucha/pineapple-mint.jpg",
        brand: "FitBasics",
      },
    ],
  },
  {
    title: "Snacking & Innovation",
    brandSlug: "fitbasics",
    intro:
      "An expanding pipeline of nutrition-led products — extending the better-for-you promise into new everyday formats.",
    items: [
      {
        name: "Protein Cookies",
        tag: "Next to Launch",
        image: "/images/lifestyle/protein-cookies.jpg",
        brand: "FitBasics",
      },
    ],
  },
  {
    title: "YM Foods — Everyday Categories",
    brandSlug: "ym-foods",
    intro:
      "High-frequency food categories built for volume, velocity and broad national reach across modern and traditional retail.",
    items: [
      { name: "Cookies", tag: "Mass-Market FMCG", brand: "YM Foods" },
      { name: "Cakes", tag: "Mass-Market FMCG", brand: "YM Foods" },
      { name: "Muffins", tag: "Mass-Market FMCG", brand: "YM Foods" },
      { name: "Chocolates", tag: "Mass-Market FMCG", brand: "YM Foods" },
      { name: "Chips", tag: "Mass-Market FMCG", brand: "YM Foods" },
      { name: "Snacks", tag: "Mass-Market FMCG", brand: "YM Foods" },
    ],
  },
  {
    title: "PlanBee — The Honey Portfolio",
    brandSlug: "planbee",
    intro:
      "Pure, premium natural honey — focused on purity, quality sourcing, premium packaging and flavour innovation.",
    items: [
      { name: "Forest Honey", tag: "Premium Honey", brand: "PlanBee" },
      { name: "Wild Honey", tag: "Premium Honey", brand: "PlanBee" },
      { name: "Tulsi Honey", tag: "Premium Honey", brand: "PlanBee" },
      { name: "Lemon Honey", tag: "Premium Honey", brand: "PlanBee" },
      { name: "Multiflora Honey", tag: "Premium Honey", brand: "PlanBee" },
      { name: "Flavoured Variants", tag: "Premium Honey", brand: "PlanBee" },
    ],
  },
];
