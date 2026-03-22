import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import CriteriosBgcllPT from "@/content/pt/criterios-bgcll.mdx";
import CriteriosBgcllEN from "@/content/en/criterios-bgcll.mdx";
import CriteriosBgcllES from "@/content/es/criterios-bgcll.mdx";

const content: Record<string, React.ComponentType> = {
  pt: CriteriosBgcllPT,
  en: CriteriosBgcllEN,
  es: CriteriosBgcllES,
};

export default async function CriteriosBgcllPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");
  const Content = content[locale] ?? content.pt;

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("bgcll.title")} accentColor="#7c3aed">
      <Content />
    </ChapterLayout>
  );
}
