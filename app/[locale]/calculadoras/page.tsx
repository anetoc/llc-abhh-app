import Link from "next/link";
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

      <div className="px-4 grid grid-cols-2 gap-3">
        {/* CLL-IPI */}
        <Link
          href={`/${locale}/calculadoras/cll-ipi`}
          className="flex flex-col gap-3 p-4 bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.04)] border-t-4 border-t-abhh-burgundy active:scale-[0.97] transition-transform"
        >
          <div className="w-11 h-11 rounded-[12px] flex items-center justify-center font-extrabold text-lg bg-abhh-burgundy/10 text-abhh-burgundy">
            𝑆
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100 leading-tight">
              {t("title")}
            </h3>
            <p className="text-[9px] text-gray-400 mt-1 leading-snug">
              Score 0–10 · {t("survival")}
            </p>
          </div>
          <span className="self-start text-[9px] font-semibold text-abhh-burgundy bg-abhh-burgundy/10 px-2 py-0.5 rounded-full">
            IPI
          </span>
        </Link>

        {/* Estadiamento Binet / Rai */}
        <Link
          href={`/${locale}/calculadoras/estadiamento`}
          className="flex flex-col gap-3 p-4 bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.04)] border-t-4 border-t-blue-600 active:scale-[0.97] transition-transform"
        >
          <div className="w-11 h-11 rounded-[12px] flex items-center justify-center font-extrabold text-base bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            Ⅲ
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100 leading-tight">
              {ts("title")}
            </h3>
            <p className="text-[9px] text-gray-400 mt-1 leading-snug">
              {ts("description")}
            </p>
          </div>
          <span className="self-start text-[9px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">
            Binet · Rai
          </span>
        </Link>
      </div>
    </main>
  );
}
