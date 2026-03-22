import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function CalculadoresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("calculator.cllIpi");
  const ts = await getTranslations("calculator.staging");
  const tn = await getTranslations("nav");

  return (
    <main className="min-h-screen pb-24">
      <div className="px-4 pt-6 pb-4">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-1">
          {tn("calculators")}
        </p>
        <h1 className="text-xl font-extrabold text-gray-900 dark:text-gray-100">
          Calculadoras
        </h1>
      </div>

      <div className="px-4 flex flex-col gap-2">
        {/* CLL-IPI */}
        <Link
          href={`/${locale}/calculadoras/cll-ipi`}
          className="flex items-center gap-3 p-3.5 bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
        >
          <div className="w-10 h-10 rounded-[12px] flex items-center justify-center font-extrabold text-base bg-abhh-burgundy/10 text-abhh-burgundy">
            𝑆
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">
              {t("title")}
            </h3>
            <p className="text-[9px] text-gray-400 mt-0.5">
              Score 0–10 · {t("survival")}
            </p>
          </div>
          <ChevronRight size={16} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
        </Link>

        {/* Estadiamento Binet / Rai */}
        <Link
          href={`/${locale}/calculadoras/estadiamento`}
          className="flex items-center gap-3 p-3.5 bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
        >
          <div className="w-10 h-10 rounded-[12px] flex items-center justify-center font-extrabold text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            Ⅲ
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">
              {ts("title")}
            </h3>
            <p className="text-[9px] text-gray-400 mt-0.5">
              {ts("description")}
            </p>
          </div>
          <ChevronRight size={16} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
        </Link>
      </div>
    </main>
  );
}
