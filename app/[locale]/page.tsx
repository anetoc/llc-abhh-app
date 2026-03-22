import { getTranslations, setRequestLocale } from "next-intl/server";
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
      <div className="px-4 mt-5">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
          {t("chaptersLabel")}
        </p>
        <div className="flex flex-col gap-2">
          {chapters.map((ch) => (
            <ChapterCard key={ch.number} chapter={ch} />
          ))}
        </div>
      </div>
    </main>
  );
}
