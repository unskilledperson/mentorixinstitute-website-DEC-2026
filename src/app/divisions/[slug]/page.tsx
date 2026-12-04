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
  return DIVISIONS.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    return {
      title: "Division Not Found",
    };
  }

  return {
    title: division.seoTitle.replace(` | ${SITE_CONFIG.brandName}`, ""),
    description: division.seoDescription,
    keywords: division.keywords,
    alternates: {
      canonical: `/divisions/${division.slug}`,
    },
    openGraph: {
      title: division.seoTitle,
      description: division.seoDescription,
      url: `/divisions/${division.slug}`,
      images: ["/images/og-cover.png"],
    },
  };
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  const otherDivisions = DIVISIONS.filter((d) => d.slug !== division.slug);

  return (
    <>
      <DivisionJsonLd
        name={division.title}
        description={division.seoDescription}
        slug={division.slug}
      />
      <DivisionDetailAnimated
        division={division}
        otherDivisions={otherDivisions}
      />
    </>
  );
}
