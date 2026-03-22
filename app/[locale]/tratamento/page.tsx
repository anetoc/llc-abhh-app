import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import TratamentoPT from "@/content/pt/tratamento.mdx";
import TratamentoEN from "@/content/en/tratamento.mdx";
import TratamentoES from "@/content/es/tratamento.mdx";

const content: Record<string, React.ComponentType> = {
  pt: TratamentoPT,
  en: TratamentoEN,
  es: TratamentoES,
};

export default async function TratamentoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");
  const Content = content[locale] ?? content.pt;

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("treatment.title")} accentColor="#19a855">
      <Content />
    </ChapterLayout>
  );
}
