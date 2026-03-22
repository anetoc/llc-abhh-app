import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";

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
      <p className="text-gray-500 text-sm italic">Conteúdo em desenvolvimento...</p>
    </ChapterLayout>
  );
}
