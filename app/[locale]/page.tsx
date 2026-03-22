import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("app");

  return (
    <main className="min-h-screen p-4">
      <h1 className="text-2xl font-bold text-abhh-burgundy">{t("title")}</h1>
      <p className="text-sm text-gray-500 mt-1">{t("subtitle")}</p>
    </main>
  );
}
