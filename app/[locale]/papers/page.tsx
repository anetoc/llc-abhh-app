import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";

type PaperType = "consenso" | "registro" | "abstract";

type Publication = {
  title: string;
  summary: string;
  journal: string;
  doi: string;
  license: string;
  type: PaperType;
};

const typeStyles: Record<PaperType, { dot: string; label: string }> = {
  consenso: { dot: "bg-abhh-burgundy", label: "Consenso" },
  registro:  { dot: "bg-blue-600",      label: "Registro" },
  abstract:  { dot: "bg-gray-400",      label: "Abstract" },
};

export default async function PapersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  const isEn = locale === "en";
  const isEs = locale === "es";

  const publications: Publication[] = [
    {
      title: isEn
        ? "Diagnosis and treatment of CLL: 2025 recommendations of the Brazilian Group of CLL of ABHH"
        : isEs
        ? "Diagnóstico y tratamiento de la LLC: recomendaciones 2025 del Grupo Brasileño de LLC de la ABHH"
        : "Diagnóstico e tratamento da LLC: recomendações 2025 do Grupo Brasileiro de LLC da ABHH",
      summary: isEn
        ? "Updated diagnostic and therapeutic recommendations for CLL"
        : isEs
        ? "Recomendaciones diagnósticas y terapéuticas actualizadas para LLC"
        : "Recomendações diagnósticas e terapêuticas atualizadas para LLC",
      journal: "Hematol Transfus Cell Ther. 2025;47(2):103822",
      doi: "https://doi.org/10.1016/j.htct.2025.103822",
      license: "CC BY 4.0",
      type: "consenso",
    },
    {
      title: isEn
        ? "Favorable outcomes of restrictive treatment indications in CLL"
        : isEs
        ? "Resultados favorables de indicaciones restrictivas de tratamiento en LLC"
        : "Desfechos favoráveis com indicações restritivas de tratamento na LLC",
      summary: isEn
        ? "Restrictive Brazilian criteria show safety and better patient selection"
        : isEs
        ? "Criterios restrictivos brasileños muestran seguridad y mejor selección de pacientes"
        : "Critérios restritivos brasileiros mostram segurança e melhor seleção de pacientes",
      journal: "Lancet Regional Health Americas. 2025;51:101234",
      doi: "https://doi.org/10.1016/j.lana.2025.101234",
      license: "CC BY-NC 4.0",
      type: "registro",
    },
    {
      title: isEn
        ? "Real-world analysis of patients with CLL treated with ibrutinib"
        : isEs
        ? "Análisis del mundo real de pacientes con LLC tratados con ibrutinib"
        : "Análise real-world de pacientes com LLC tratados com ibrutinibe",
      summary: isEn
        ? "Real-world analysis of ibrutinib in 310 Brazilian patients"
        : isEs
        ? "Análisis real-world de ibrutinib en 310 pacientes brasileños"
        : "Análise real-world de ibrutinib em 310 pacientes brasileiros",
      journal: "Blood Global Hematology. 2025;1(3):100019",
      doi: "https://doi.org/10.1016/j.bglo.2025.100019",
      license: "CC BY-NC-ND 4.0",
      type: "registro",
    },
    {
      title: isEn
        ? "Outcomes of Conservative Indication Criteria for First-Line Treatment in CLL"
        : isEs
        ? "Resultados de Criterios Conservadores de Indicación para Tratamiento de Primera Línea en LLC"
        : "Desfechos com Critérios Conservadores de Indicação para Tratamento de Primeira Linha na LLC",
      summary: isEn
        ? "Survival data with conservative treatment indication criteria"
        : isEs
        ? "Datos de sobrevida con criterios conservadores de indicación de tratamiento"
        : "Dados de sobrevida com critérios conservadores de indicação de tratamento",
      journal: "Blood. 2023;142:6534–6536 (ASH Abstract)",
      doi: "https://doi.org/10.1182/blood-2023-190590",
      license: "ASH",
      type: "abstract",
    },
  ];

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("papers")}>
      <div className="flex flex-col gap-3">
        {publications.map((pub) => {
          const typeStyle = typeStyles[pub.type];
          const typeLabel = isEn
            ? pub.type === "consenso" ? "Consensus" : pub.type === "registro" ? "Registry" : "Abstract"
            : isEs
            ? pub.type === "consenso" ? "Consenso" : pub.type === "registro" ? "Registro" : "Abstract"
            : typeStyle.label;

          return (
            <div
              key={pub.doi}
              className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4"
            >
              {/* Type badge */}
              <div className="flex items-center gap-1.5 mb-2">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${typeStyle.dot}`} />
                <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-gray-500 dark:text-gray-400">
                  {typeLabel}
                </span>
              </div>

              {/* Title */}
              <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 leading-snug mb-1.5">
                <em>{pub.title}</em>
              </p>

              {/* Summary */}
              <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-snug mb-1.5">
                {pub.summary}
              </p>

              {/* Journal */}
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mb-3">
                {pub.journal}
              </p>

              {/* Footer: DOI button + license */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={pub.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-abhh-burgundy/10 dark:bg-abhh-burgundy/20 text-abhh-burgundy dark:text-red-400 text-[10px] font-semibold hover:bg-abhh-burgundy/20 dark:hover:bg-abhh-burgundy/30 transition-colors"
                >
                  <span>DOI</span>
                  <span className="opacity-70">↗</span>
                </a>
                <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-[#1e2240] text-gray-500 dark:text-gray-400">
                  {pub.license}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </ChapterLayout>
  );
}
