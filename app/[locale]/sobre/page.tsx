import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default async function SobrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("about")}>
      <div className="flex flex-col gap-4">
        {/* App info */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-1">
            Aplicativo
          </p>
          <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
            Consenso LLC — ABHH
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
            Versão 1.0.0 · 2025
          </p>
        </div>

        {/* BGCLL description */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            Grupo Brasileiro de LLC
          </p>
          <ul className="flex flex-col gap-1.5">
            {[
              "Grupo colaborativo de especialistas brasileiros em hematologia",
              "Dedicado ao estudo e manejo clínico da LLC no Brasil",
              "Publica recomendações nacionais baseadas em evidências",
              "Desenvolve pesquisa clínica com foco no sistema de saúde brasileiro",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-abhh-burgundy font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-gray-700 dark:text-gray-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ABHH info */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            ABHH
          </p>
          <ul className="flex flex-col gap-1.5">
            {[
              "Principal sociedade científica brasileira de hematologia",
              "Este app é publicado sob o auspício da ABHH",
              "Periódico oficial: Hematology, Transfusion and Cell Therapy",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-abhh-burgundy font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-gray-700 dark:text-gray-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Theme toggle */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-3">
            Tema
          </p>
          <div className="flex items-center justify-between">
            <p className="text-[11px] text-gray-600 dark:text-gray-400">
              Claro / Escuro / Sistema
            </p>
            <ThemeToggle />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-card p-4">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-2">
            Aviso Legal
          </p>
          <ul className="flex flex-col gap-1.5">
            {[
              "Ferramenta educacional para profissionais de saúde",
              "Baseado no Consenso Brasileiro de LLC (2025)",
              "Não substitui o julgamento clínico individual",
              "Considerar disponibilidade local de medicamentos e exames",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Credits */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            Créditos
          </p>
          <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
            Baseado nas recomendações do{" "}
            <span className="font-semibold">
              Grupo Brasileiro de LLC da ABHH
            </span>
            , publicadas em{" "}
            <span className="italic">
              Hematol Transfus Cell Ther. 2025;47(2):103822
            </span>
            . Os autores do consenso são os responsáveis pelo conteúdo
            científico deste aplicativo.
          </p>
          <a
            href="https://doi.org/10.1016/j.htct.2025.103822"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-[10px] text-abhh-burgundy font-medium underline underline-offset-2"
          >
            doi:10.1016/j.htct.2025.103822
          </a>
        </div>
      </div>
    </ChapterLayout>
  );
}
