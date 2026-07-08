export type DownloadItem = {
  title: string;
  description: string;
  file?: string;
  format: string;
  brand: string;
};

export const downloads: DownloadItem[] = [
  {
    title: "Corporate Profile",
    description:
      "The complete Arvaana Ventures corporate profile — who we are, our vision, our brand ecosystem and the investment case.",
    file: "/downloads/Arvaana_Corporate_Profile.pdf",
    format: "PDF",
    brand: "Arvaana Ventures",
  },
  {
    title: "FitBasics Instant Coffee",
    description:
      "The FitBasics Instant Coffee collection — five flavour profiles in convenient, modern single-serve sachets.",
    file: "/downloads/FitBasics_Instant_Coffee.pdf",
    format: "PDF",
    brand: "FitBasics",
  },
  {
    title: "FitBasics Kombucha Presentation",
    description:
      "An introduction to FitBasics Kombucha — naturally fermented, gut-friendly beverages across seven flavours.",
    file: "/downloads/FitBasics_Kombucha_Presentation.pdf",
    format: "PDF",
    brand: "FitBasics",
  },
  {
    title: "Brand Catalogue",
    description:
      "The complete product catalogue across all Arvaana brands. Coming soon.",
    format: "PDF",
    brand: "Arvaana Ventures",
  },
  {
    title: "Investment Deck",
    description:
      "The Arvaana Ventures investment opportunity in detail. Available on request.",
    format: "PDF",
    brand: "Arvaana Ventures",
  },
];
