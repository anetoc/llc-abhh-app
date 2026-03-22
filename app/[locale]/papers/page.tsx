import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChapterLayout } from "@/components/atlas/chapter-layout";

const publications = [
  {
    title:
      "Diagnosis and treatment of CLL: 2025 recommendations of the Brazilian Group of CLL of ABHH",
    journal: "Hematol Transfus Cell Ther. 2025;47(2):103822",
    doi: "https://doi.org/10.1016/j.htct.2025.103822",
    license: "CC BY 4.0",
  },
  {
    title: "Favorable outcomes of restrictive treatment indications in CLL",
    journal: "Lancet Regional Health Americas. 2025;51:101234",
    doi: "https://doi.org/10.1016/j.lana.2025.101234",
    license: "CC BY-NC 4.0",
  },
  {
    title: "Real-world analysis of patients with CLL treated with ibrutinib",
    journal: "Blood Global Hematology. 2025;1(3):100019",
    doi: "https://doi.org/10.1016/j.bglo.2025.100019",
    license: "CC BY-NC-ND 4.0",
  },
  {
    title:
      "Outcomes of Conservative Indication Criteria for First-Line Treatment in CLL",
    journal: "Blood. 2023;142:6534-6536 (ASH Abstract)",
    doi: "https://doi.org/10.1182/blood-2023-190590",
    license: "ASH",
  },
];

export default async function PapersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <ChapterLayout backHref={`/${locale}`} title={t("papers")}>
      <div className="flex flex-col gap-3">
        {publications.map((pub) => (
          <div
            key={pub.doi}
            className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] p-4"
          >
            <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 leading-snug mb-2">
              <em>{pub.title}</em>
            </p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-3">
              {pub.journal}
            </p>
            <div className="flex items-center justify-between gap-2">
              <a
                href={pub.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-abhh-burgundy font-medium underline underline-offset-2 truncate"
              >
                {pub.doi.replace("https://doi.org/", "doi:")}
              </a>
              <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-[#1e2240] text-gray-500 dark:text-gray-400">
                {pub.license}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ChapterLayout>
  );
}
