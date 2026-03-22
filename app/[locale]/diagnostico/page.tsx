import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import DiagnosticoPT from "@/content/pt/diagnostico.mdx";
import DiagnosticoEN from "@/content/en/diagnostico.mdx";
import DiagnosticoES from "@/content/es/diagnostico.mdx";

const content: Record<string, React.ComponentType> = {
  pt: DiagnosticoPT,
  en: DiagnosticoEN,
  es: DiagnosticoES,
};

export default async function DiagnosticoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");
  const Content = content[locale] ?? content.pt;

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("diagnosis.title")} accentColor="#811519">
      <Content />
    </ChapterLayout>
  );
}
