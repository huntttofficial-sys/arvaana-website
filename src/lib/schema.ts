import { site } from "./site";
import { brands } from "./brands";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/logos/arvaana.png`,
  email: site.email,
  telephone: site.phones[0],
  slogan: site.tagline,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Floor, Shruthi Pride, Vijay Vihar Colony, Bolarum",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500010",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.role,
  },
  brand: brands.map((b) => ({
    "@type": "Brand",
    name: b.name,
    url: `${site.url}/brands/${b.slug}`,
    description: b.summary,
  })),
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": `${site.url}/#organization` },
};

export function webPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  type?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${site.url}${opts.path}`,
    url: `${site.url}${opts.path}`,
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": `${site.url}/#website` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function brandSchema(slug: string) {
  const brand = brands.find((b) => b.slug === slug);
  if (!brand) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    "@id": `${site.url}/brands/${brand.slug}#brand`,
    name: brand.name,
    url: `${site.url}/brands/${brand.slug}`,
    description: brand.description,
    logo: `${site.url}${brand.logo}`,
    parentOrganization: { "@id": `${site.url}/#organization` },
  };
}

export function productListSchema(
  path: string,
  products: { name: string; brand: string; image?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: `${site.url}${path}`,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        brand: { "@type": "Brand", name: p.brand },
        ...(p.image ? { image: `${site.url}${p.image}` } : {}),
      },
    })),
  };
}
