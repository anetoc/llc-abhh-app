import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Logo } from "@/components/brand/logo";

const AUTHORS = [
  "Carlos Sérgio Chiattone",
  "Fernanda de Morais Marques",
  "Valeria Buccheri",
  "Mihoko Yamamoto",
  "Sergio Costa Fortier",
  "Maura Rosane Valerio Ikoma-Colturato",
  "Nelson Hamerschlak",
  "Vera Lucia de Piratininga Figueiredo",
  "Talita Maira Bueno da Silveira",
  "Abel Costa",
  "Dani Laks",
  "Rony Schaffel",
  "Wolney Gois Barreto",
  "Adriana Scheliga",
  "Pedro Amoedo Fernandes",
  "Samir Kanaan Nabhan",
  "Rafael Dezen Gaiolla",
  "Matheus Vescovi Gonçalves",
  "Danielle Leão Cordeiro de Farias",
  "Glaciano Ribeiro",
  "Marcelo Pitombeira de Lacerda",
  "Celso Arrais-Rodrigues",
];

export default async function SobrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  const isEn = locale === "en";
  const isEs = locale === "es";

  const labels = {
    app: isEn ? "Application" : isEs ? "Aplicación" : "Aplicativo",
    version: isEn ? "Version" : isEs ? "Versión" : "Versão",
    lastUpdate: isEn ? "Last updated: March 2025" : isEs ? "Última actualización: Marzo 2025" : "Última atualização: Março 2025",
    bgcll: isEn ? "Brazilian Group of CLL" : isEs ? "Grupo Brasileño de LLC" : "Grupo Brasileiro de LLC",
    bgcllItems: isEn
      ? [
          "Collaborative group of Brazilian hematology specialists",
          "Dedicated to the study and clinical management of CLL in Brazil",
          "Publishes national evidence-based recommendations",
          "Conducts clinical research focused on the Brazilian health system",
        ]
      : isEs
      ? [
          "Grupo colaborativo de especialistas brasileños en hematología",
          "Dedicado al estudio y manejo clínico de la LLC en Brasil",
          "Publica recomendaciones nacionales basadas en evidencias",
          "Desarrolla investigación clínica con foco en el sistema de salud brasileño",
        ]
      : [
          "Grupo colaborativo de especialistas brasileiros em hematologia",
          "Dedicado ao estudo e manejo clínico da LLC no Brasil",
          "Publica recomendações nacionais baseadas em evidências",
          "Desenvolve pesquisa clínica com foco no sistema de saúde brasileiro",
        ],
    abhh: "ABHH",
    abhhItems: isEn
      ? [
          "Leading Brazilian scientific society in hematology",
          "This app is published under the auspices of ABHH",
          "Official journal: Hematology, Transfusion and Cell Therapy (HTCT)",
          "HTCT is indexed in PubMed/MEDLINE and SciELO",
        ]
      : isEs
      ? [
          "Principal sociedad científica brasileña de hematología",
          "Esta app es publicada bajo el auspicio de la ABHH",
          "Revista oficial: Hematology, Transfusion and Cell Therapy (HTCT)",
          "HTCT está indexada en PubMed/MEDLINE y SciELO",
        ]
      : [
          "Principal sociedade científica brasileira de hematologia",
          "Este app é publicado sob o auspício da ABHH",
          "Periódico oficial: Hematology, Transfusion and Cell Therapy (HTCT)",
          "HTCT indexado no PubMed/MEDLINE e SciELO",
        ],
    theme: isEn ? "Theme" : isEs ? "Tema" : "Tema",
    themeLabel: isEn ? "Light / Dark / System" : isEs ? "Claro / Oscuro / Sistema" : "Claro / Escuro / Sistema",
    disclaimer: isEn ? "Legal Notice" : isEs ? "Aviso Legal" : "Aviso Legal",
    disclaimerItems: isEn
      ? [
          "Educational tool for healthcare professionals",
          "Based on the Brazilian CLL Consensus (2025)",
          "Does not replace individual clinical judgment",
          "Consider local availability of drugs and tests",
        ]
      : isEs
      ? [
          "Herramienta educacional para profesionales de la salud",
          "Basado en el Consenso Brasileño de LLC (2025)",
          "No sustituye el juicio clínico individual",
          "Considerar disponibilidad local de medicamentos y exámenes",
        ]
      : [
          "Ferramenta educacional para profissionais de saúde",
          "Baseado no Consenso Brasileiro de LLC (2025)",
          "Não substitui o julgamento clínico individual",
          "Considerar disponibilidade local de medicamentos e exames",
        ],
    authors: isEn ? "Authors" : isEs ? "Autores" : "Autores",
    onBehalf: isEn
      ? "On behalf of the Brazilian Group of Chronic Lymphocytic Leukemia"
      : isEs
      ? "En nombre del Grupo Brasileño de Leucemia Linfocítica Crónica"
      : "Em nome do Grupo Brasileiro de Leucemia Linfocítica Crônica",
    contact: isEn ? "Contact" : isEs ? "Contacto" : "Contato",
    correspondingAuthor: isEn ? "Corresponding author" : isEs ? "Autor correspondiente" : "Autor correspondente",
    credits: isEn ? "Credits" : isEs ? "Créditos" : "Créditos",
    creditsText: isEn
      ? "Based on the recommendations of the Brazilian CLL Group of ABHH, published in"
      : isEs
      ? "Basado en las recomendaciones del Grupo Brasileño de LLC de la ABHH, publicadas en"
      : "Baseado nas recomendações do Grupo Brasileiro de LLC da ABHH, publicadas em",
    creditsResponsibility: isEn
      ? "The consensus authors are responsible for the scientific content of this application."
      : isEs
      ? "Los autores del consenso son los responsables del contenido científico de esta aplicación."
      : "Os autores do consenso são os responsáveis pelo conteúdo científico deste aplicativo.",
  };

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("about")}>
      <div className="flex flex-col gap-4">

        {/* Identity header — Logo + app name */}
        <div className="flex flex-col items-center py-5 gap-2">
          <Logo size={72} />
          <p className="text-base font-extrabold text-gray-900 dark:text-gray-100 tracking-tight mt-1">
            {isEn ? "CLL Consensus — ABHH" : "Consenso LLC — ABHH"}
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400">
            {labels.version} 1.0.0 · {labels.lastUpdate}
          </p>
        </div>

        {/* BGCLL description — blue left border */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4 border-l-4 border-l-blue-600">
          <p className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-2">
            {labels.bgcll}
          </p>
          <ul className="flex flex-col gap-1.5">
            {labels.bgcllItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-blue-500 font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-gray-700 dark:text-gray-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ABHH info */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            {labels.abhh}
          </p>
          <ul className="flex flex-col gap-1.5">
            {labels.abhhItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-abhh-burgundy font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-gray-700 dark:text-gray-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Authors */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-3">
            {labels.authors}
          </p>
          <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
            {AUTHORS.join(", ")}
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-2 italic">
            {labels.onBehalf}
          </p>
        </div>

        {/* Theme toggle */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-3">
            {labels.theme}
          </p>
          <div className="flex items-center justify-between">
            <p className="text-[11px] text-gray-600 dark:text-gray-400">
              {labels.themeLabel}
            </p>
            <ThemeToggle />
          </div>
        </div>

        {/* Disclaimer — amber accent */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-l-4 border-amber-200 dark:border-amber-800/50 border-l-amber-500 rounded-card p-4">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-2">
            {labels.disclaimer}
          </p>
          <ul className="flex flex-col gap-1.5">
            {labels.disclaimerItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold mt-0.5 flex-shrink-0 text-[10px]">·</span>
                <span className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            {labels.contact}
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">
            {labels.correspondingAuthor}
          </p>
          <a
            href="mailto:celsoarrais@gmail.com"
            className="text-[11px] text-abhh-burgundy font-medium underline underline-offset-2"
          >
            celsoarrais@gmail.com
          </a>
        </div>

        {/* Credits */}
        <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4">
          <p className="text-xs font-bold text-abhh-burgundy uppercase tracking-wide mb-2">
            {labels.credits}
          </p>
          <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
            {labels.creditsText}{" "}
            <span className="italic">
              Hematol Transfus Cell Ther. 2025;47(2):103822
            </span>
            . {labels.creditsResponsibility}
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
