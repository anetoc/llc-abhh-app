import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import PrognosticoPT from "@/content/pt/prognostico.mdx";

export default async function PrognosticoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("prognosis.title")}>
      <PrognosticoPT />
    </ChapterLayout>
  );
}
