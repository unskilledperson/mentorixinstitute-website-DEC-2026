import { permanentRedirect } from "next/navigation";

export default async function DivisionSlugRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/services/${slug}`);
}
