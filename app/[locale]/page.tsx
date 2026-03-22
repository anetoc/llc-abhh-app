import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { HeroCard } from "@/components/atlas/hero-card";
import { QuickAccess } from "@/components/atlas/quick-access";
import { ChapterCard } from "@/components/atlas/chapter-card";
import { chapters } from "@/lib/chapters";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <main className="min-h-screen pb-24">
      <HeroCard />
      <QuickAccess />
      {/* Quick Reference banner */}
      <div className="px-4 mt-4">
        <Link
          href={`/${locale}/quick-ref`}
          className="flex items-center gap-3 p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 shadow-[0_2px_8px_rgba(220,38,38,0.08)] active:scale-[0.98] transition-all duration-200 hover:shadow-[0_4px_12px_rgba(220,38,38,0.12)]"
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-red-100 dark:bg-red-900/40 flex-shrink-0">
            <AlertTriangle size={18} className="text-red-600 dark:text-red-400" strokeWidth={2} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-extrabold text-red-700 dark:text-red-300 leading-tight">
              {t("quickRefCard")}
            </p>
            <p className="text-[9px] text-red-500 dark:text-red-400/70 mt-0.5">
              {t("quickRefSub")}
            </p>
          </div>
          <span className="text-[9px] font-bold text-red-500 dark:text-red-400 flex-shrink-0">Ver →</span>
        </Link>
      </div>

      <div className="px-4 mt-5">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
          {t("chaptersLabel")}
        </p>
        <div className="flex flex-col gap-2">
          {chapters.map((ch, i) => (
            <ChapterCard key={ch.number} chapter={ch} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
