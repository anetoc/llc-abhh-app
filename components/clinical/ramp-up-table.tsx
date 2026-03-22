"use client";

import { AlertTriangle } from "lucide-react";

const RAMP_UP_STEPS = [
  { week: "Semana 1", dose: 20, maxDose: 400, tlsRisk: "Alto" },
  { week: "Semana 2", dose: 50, maxDose: 400, tlsRisk: "Alto" },
  { week: "Semana 3", dose: 100, maxDose: 400, tlsRisk: "Moderado" },
  { week: "Semana 4", dose: 200, maxDose: 400, tlsRisk: "Moderado" },
  { week: "Semana 5+", dose: 400, maxDose: 400, tlsRisk: "Baixo" },
];

const tlsColors: Record<string, string> = {
  Alto: "text-red-600 dark:text-red-400",
  Moderado: "text-amber-600 dark:text-amber-400",
  Baixo: "text-green-600 dark:text-green-400",
};

function DoseDots({ dose }: { dose: number }) {
  // Represent dose visually as filled/empty circles on a 5-dot scale
  const steps = RAMP_UP_STEPS.map((s) => s.dose);
  const filled = steps.indexOf(dose) + 1; // number of filled dots

  return (
    <div className="flex items-center gap-1">
      {steps.map((_, i) => (
        <span
          key={i}
          className={`
            inline-block rounded-full transition-all
            ${
              i < filled
                ? "bg-abhh-burgundy dark:bg-red-500"
                : "bg-gray-200 dark:bg-gray-700"
            }
            ${i === filled - 1 ? "w-3 h-3" : "w-2 h-2"}
          `}
        />
      ))}
      <span className="ml-1.5 text-[10px] font-bold text-gray-700 dark:text-gray-300">
        {dose} mg
      </span>
    </div>
  );
}

export function RampUpTable() {
  return (
    <div className="my-4">
      {/* Table */}
      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
            Escalonamento de Venetoclax — 5 semanas
          </p>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {RAMP_UP_STEPS.map((step) => (
            <div
              key={step.week}
              className="flex items-center justify-between px-4 py-3 gap-3"
            >
              <div className="w-20 flex-shrink-0">
                <p className="text-[10px] font-semibold text-gray-700 dark:text-gray-300">
                  {step.week}
                </p>
                <p className={`text-[9px] font-bold ${tlsColors[step.tlsRisk]}`}>
                  SLT: {step.tlsRisk}
                </p>
              </div>
              <div className="flex-1">
                <DoseDots dose={step.dose} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TLS Warning */}
      <div className="mt-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700/50 px-4 py-3">
        <div className="flex items-start gap-2">
          <AlertTriangle size={14} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
          <div>
            <p className="text-[10px] font-bold text-red-700 dark:text-red-300 uppercase tracking-wide">
              Risco de Síndrome de Lise Tumoral (SLT)
            </p>
            <p className="text-[10px] text-red-600 dark:text-red-400 mt-1 leading-relaxed">
              Avaliar risco de SLT antes de iniciar (leucócitos, creatinina,
              ácido úrico, LDH, fosfato). Hidratação oral obrigatória 1–2 L/dia.
              Alopurinol profilático nas semanas 1–2. Monitorizar eletrólitos 6–8h
              após 1ª dose de cada nível. Considerar hospitalização em risco alto
              (linfócitos ≥25×10⁹/L ou linfonodo ≥5 cm).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
