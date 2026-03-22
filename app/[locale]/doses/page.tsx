import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import DosesPT from "@/content/pt/doses.mdx";
import DosesEN from "@/content/en/doses.mdx";
import DosesES from "@/content/es/doses.mdx";

const content: Record<string, React.ComponentType> = {
  pt: DosesPT,
  en: DosesEN,
  es: DosesES,
};

export default async function DosesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");
  const Content = content[locale] ?? content.pt;

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("doses.title")} accentColor="#e67e22">
      <Content />
    </ChapterLayout>
  );
}
