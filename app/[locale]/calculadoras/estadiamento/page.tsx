import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StagingCalculator } from "@/components/clinical/staging-calculator";

export default async function EstadiamentoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("calculator.staging");

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <div className="px-4 pt-4 pb-4 flex items-center gap-3">
        <Link
          href={`/${locale}/calculadoras`}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-abhh-burgundy active:scale-95 transition-transform"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
        </Link>
        <h1 className="text-base font-extrabold text-gray-900 dark:text-gray-100">
          {t("title")}
        </h1>
      </div>

      <StagingCalculator />
    </main>
  );
}
