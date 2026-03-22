import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";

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
          <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
            O Grupo Brasileiro de Leucemia Linfocítica Crônica (BGCLL) é um grupo
            colaborativo de especialistas brasileiros em hematologia dedicado ao
            estudo e à otimização do manejo clínico da LLC no Brasil. O grupo
            publica recomendações nacionais baseadas em evidências e desenvolve
            pesquisa clínica própria com foco na realidade do sistema de saúde
            brasileiro.
          </p>
        </div>

        {/* ABHH info */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            ABHH
          </p>
          <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
            A Associação Brasileira de Hematologia, Hemoterapia e Terapia Celular
            (ABHH) é a principal sociedade científica brasileira de hematologia.
            Este aplicativo é publicado sob o auspício da ABHH e do periódico
            oficial{" "}
            <span className="italic">
              Hematology, Transfusion and Cell Therapy
            </span>
            .
          </p>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-card p-4">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-2">
            Aviso Legal
          </p>
          <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
            Este aplicativo é uma ferramenta educacional destinada a
            profissionais de saúde. As informações apresentadas baseiam-se no
            Consenso Brasileiro de LLC (2025) e não substituem o julgamento
            clínico individual. O uso das recomendações deve considerar o
            contexto clínico de cada paciente e a disponibilidade local de
            medicamentos e exames.
          </p>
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
