import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import DosesPT from "@/content/pt/doses.mdx";

export default async function DosesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("doses.title")}>
      <DosesPT />
    </ChapterLayout>
  );
}
