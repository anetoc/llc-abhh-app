"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type CriteriaRow = {
  criteria: string;
  iwcll: string;
  bgcll: string;
  rationale?: string;
  isDifferent: boolean;
};

const CRITERIA_ROWS: CriteriaRow[] = [
  {
    criteria: "Falência medular",
    iwcll: "Hb <10 g/dL ou plaquetas <100×10⁹/L",
    bgcll: "Anemia ou trombocitopenia sintomática",
    rationale:
      "iwCLL usa limites quantitativos absolutos; BGCLL prioriza o impacto clínico independentemente de valores numéricos, dando maior flexibilidade clínica.",
    isDifferent: true,
  },
  {
    criteria: "Esplenomegalia",
    iwcll: "≥6 cm abaixo do rebordo costal, progressiva ou sintomática",
    bgcll: "Sintomática",
    rationale:
      "BGCLL não exige tamanho mínimo definido — qualquer esplenomegalia sintomática é suficiente, refletindo a variabilidade clínica.",
    isDifferent: true,
  },
  {
    criteria: "Linfadenopatia",
    iwcll: "≥10 cm, progressiva ou sintomática",
    bgcll: "Massiva e sintomática",
    rationale:
      "iwCLL define limiar de 10 cm; BGCLL adota critério qualitativo ('massiva e sintomática'), priorizando impacto funcional.",
    isDifferent: true,
  },
  {
    criteria: "Linfocitose progressiva",
    iwcll: "≥50% em 2 meses ou tempo de duplicação <6 meses",
    bgcll: "Não considerada isoladamente",
    rationale:
      "Linfocitose progressiva isolada na BGCLL não é indicação de tratamento sem outros critérios clínicos — evita tratamento desnecessário por cinética laboratorial.",
    isDifferent: true,
  },
  {
    criteria: "Citopenias autoimunes",
    iwcll: "Não responsiva a corticosteroides",
    bgcll: "Não responsiva a corticosteroides ou outras terapias",
    rationale:
      "BGCLL amplia o critério para incluir falha a outras terapias imunossupressoras além de corticoides.",
    isDifferent: true,
  },
  {
    criteria: "Doença extraganglionar",
    iwcll: "Infiltração sintomática ou com comprometimento funcional",
    bgcll: "Não considerada isoladamente",
    rationale:
      "BGCLL não inclui doença extraganglionar como critério isolado de tratamento.",
    isDifferent: true,
  },
  {
    criteria: "Sintomas constitucionais",
    iwcll:
      "Febre >38°C ≥2 semanas, sudorese noturna, perda de peso ≥10% em 6 meses, fadiga intensa (ECOG ≥2)",
    bgcll: "Perda de peso significativa, fadiga, febre, sudorese noturna",
    rationale:
      "Ambos reconhecem sintomas constitucionais como critério; iwCLL define limiares quantitativos enquanto BGCLL usa julgamento clínico qualitativo.",
    isDifferent: false,
  },
];

export function CriteriaComparison() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  function toggleRow(idx: number) {
    setExpandedRow((prev) => (prev === idx ? null : idx));
  }

  return (
    <div className="my-4">
      {/* Column headers */}
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-px mb-1 px-1">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
          Critério
        </p>
        <p className="text-[9px] font-bold text-chapter-prognosis-text dark:text-[#5588cc] uppercase tracking-[2px]">
          iwCLL
        </p>
        <p className="text-[9px] font-bold text-chapter-bgcll-text dark:text-[#9966ee] uppercase tracking-[2px]">
          BGCLL
        </p>
      </div>

      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {CRITERIA_ROWS.map((row, idx) => {
            const isExpanded = expandedRow === idx;
            const hasRationale = Boolean(row.rationale);

            return (
              <div key={idx}>
                <button
                  onClick={() => hasRationale && toggleRow(idx)}
                  disabled={!hasRationale}
                  aria-expanded={isExpanded}
                  className={`
                    w-full text-left grid grid-cols-[1fr_1fr_1fr] gap-2 px-3 py-3
                    transition-colors
                    ${hasRationale ? "active:bg-gray-50 dark:active:bg-white/5 cursor-pointer" : "cursor-default"}
                    ${row.isDifferent ? "bg-[#811519]/5 dark:bg-[#811519]/10" : ""}
                  `}
                >
                  {/* Criteria name */}
                  <div className="flex items-start gap-1.5">
                    {row.isDifferent && (
                      <span className="w-1 h-1 rounded-full bg-abhh-burgundy dark:bg-red-400 flex-shrink-0 mt-1.5" />
                    )}
                    <span
                      className={`text-[10px] font-semibold leading-snug ${
                        row.isDifferent
                          ? "text-gray-800 dark:text-gray-200"
                          : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {row.criteria}
                    </span>
                    {hasRationale && (
                      <ChevronDown
                        size={10}
                        className={`text-gray-300 dark:text-gray-600 ml-auto flex-shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>

                  {/* iwCLL column */}
                  <p
                    className={`text-[10px] leading-snug ${
                      row.isDifferent
                        ? "text-chapter-prognosis-text dark:text-[#5588cc]"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {row.iwcll}
                  </p>

                  {/* BGCLL column */}
                  <p
                    className={`text-[10px] leading-snug ${
                      row.isDifferent
                        ? "text-chapter-bgcll-text dark:text-[#9966ee]"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {row.bgcll}
                  </p>
                </button>

                {/* Expanded rationale */}
                {isExpanded && row.rationale && (
                  <div className="px-3 pb-3 pt-1 bg-gray-50 dark:bg-gray-800/40 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-1">
                      Racional
                    </p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-relaxed">
                      {row.rationale}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex items-center gap-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-abhh-burgundy dark:bg-red-400" />
          <span className="text-[9px] text-gray-500 dark:text-gray-400">
            Critério divergente entre as diretrizes
          </span>
        </div>
        <span className="text-[9px] text-gray-400">· Toque para ver racional</span>
      </div>
    </div>
  );
}
