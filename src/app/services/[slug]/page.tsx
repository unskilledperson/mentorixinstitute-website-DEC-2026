import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DIVISIONS,
  SITE_CONFIG,
  getDivisionBySlug,
} from "@/data/mentorix-content";
import { DivisionJsonLd } from "@/components/seo/JsonLd";
import { DivisionDetailAnimated } from "@/components/divisions/DivisionDetailAnimated";

export function generateStaticParams() {
  return DIVISIONS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getDivisionBySlug(slug);
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seoTitle.replace(` | ${SITE_CONFIG.brandName}`, ""),
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
      images: ["/images/og-cover.png"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getDivisionBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = DIVISIONS.filter((d) => d.slug !== service.slug);

  return (
    <>
      <DivisionJsonLd
        name={service.title}
        description={service.seoDescription}
        slug={service.slug}
      />
      <DivisionDetailAnimated
        division={service}
        otherDivisions={otherServices}
      />
    </>
  );
}
