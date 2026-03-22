import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import PrognosticoPT from "@/content/pt/prognostico.mdx";
import PrognosticoEN from "@/content/en/prognostico.mdx";
import PrognosticoES from "@/content/es/prognostico.mdx";

const content: Record<string, React.ComponentType> = {
  pt: PrognosticoPT,
  en: PrognosticoEN,
  es: PrognosticoES,
};

export default async function PrognosticoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");
  const Content = content[locale] ?? content.pt;

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("prognosis.title")} accentColor="#1956a8">
      <Content />
    </ChapterLayout>
  );
}
