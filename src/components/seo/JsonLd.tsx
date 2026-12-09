import { DIVISIONS, SITE_CONFIG } from "@/data/mentorix-content";

export function OrganizationJsonLd() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.heroIntro,
    url: baseUrl,
    logo: `${baseUrl}/images/mentorix-logo.png`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    foundingDate: SITE_CONFIG.established,
    slogan: SITE_CONFIG.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: ["AE", "SA", "QA", "KW", "OM", "BH"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Six Core Services",
      itemListElement: DIVISIONS.map((service, index) => ({
        "@type": "OfferCatalog",
        position: index + 1,
        name: service.title,
        description: service.focus,
        url: `${baseUrl}/services/${service.slug}`,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function DivisionJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        description,
        url: `${baseUrl}/services/${slug}`,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE_CONFIG.brandName,
          url: baseUrl,
        },
        areaServed: "Dubai, UAE & GCC",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${baseUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name,
            item: `${baseUrl}/services/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
