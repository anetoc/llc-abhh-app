import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import CriteriosBgcllPT from "@/content/pt/criterios-bgcll.mdx";

export default async function CriteriosBgcllPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("bgcll.title")}>
      <CriteriosBgcllPT />
    </ChapterLayout>
  );
}
