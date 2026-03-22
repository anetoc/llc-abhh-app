import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { ChevronLeft, AlertTriangle, Zap, Pill, Scissors } from "lucide-react";
import {
  EmergencySectionCard,
  TlsRiskRow,
  KeyValue,
  InlineWarning,
  InteractionRow,
  SuspensionTable,
} from "@/components/clinical/emergency-card";

export default async function QuickRefPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("quickRef");

  return (
    <main className="min-h-screen pb-24 pt-4">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 mb-2">
        <Link href={`/${locale}`} className="text-abhh-burgundy hover:text-abhh-accent transition-colors">
          <ChevronLeft size={20} strokeWidth={2.5} />
        </Link>
        <h1 className="text-sm font-bold text-gray-900 dark:text-gray-100">{t("title")}</h1>
      </div>

      {/* Alert banner */}
      <div className="mx-4 mb-4 flex items-center gap-2 rounded-xl bg-red-600 px-3.5 py-2.5">
        <AlertTriangle size={14} className="text-white flex-shrink-0" />
        <p className="text-[10px] font-semibold text-white leading-snug">{t("subtitle")}</p>
      </div>

      <div className="px-4">

        {/* ── 1. TLS ── */}
        <EmergencySectionCard
          title={t("tls")}
          icon={<Zap size={14} className="text-red-500 flex-shrink-0" />}
        >
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
            Venetoclax — Avaliação obrigatória antes do ramp-up
          </p>

          <TlsRiskRow
            level="high"
            criteria="Linfonodo ≥ 10 cm  OU  linfonodo ≥ 5 cm + linfócitos ≥ 25 × 10⁹/L"
            action="Considerar hospitalização nas primeiras doses"
          />
          <TlsRiskRow
            level="medium"
            criteria="Linfonodo 5–10 cm  OU  linfócitos ≥ 25 × 10⁹/L"
            action="Monitoramento ambulatorial intensificado"
          />
          <TlsRiskRow
            level="low"
            criteria="Nenhum dos critérios acima"
            action="Monitoramento padrão"
          />

          <div className="mt-3 space-y-0">
            <KeyValue label="Monitoramento" value="A cada ramp-up" valueColor="text-gray-800 dark:text-gray-200" />
            <KeyValue label="Exames" value="Eletrólitos + creatinina" valueColor="text-gray-800 dark:text-gray-200" />
          </div>

          <InlineWarning level="info">
            <strong>Profilaxia:</strong> Hidratação vigorosa + alopurinol. Rasburicase se ácido úrico elevado (alto risco).
          </InlineWarning>
        </EmergencySectionCard>

        {/* ── 2. BTKi adverse events ── */}
        <EmergencySectionCard
          title={t("adverseEvents")}
          icon={<AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />}
        >
          {/* AF */}
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
            Fibrilação Atrial
          </p>
          <div className="space-y-0 mb-2">
            <KeyValue label="Ibrutinib" value="5–10%" valueColor="text-red-600 dark:text-red-400" />
            <KeyValue label="Acalabrutinib / Zanubrutinib" value="Menor" valueColor="text-amber-600 dark:text-amber-400" />
          </div>
          <InlineWarning level="caution">
            <strong>Controle de frequência:</strong> β-bloqueador ou diltiazem.{" "}
            <strong>Anticoagulação:</strong> evitar varfarina — preferir DOAC.
          </InlineWarning>
          <InlineWarning level="info">
            Considerar troca para acalabrutinib/zanubrutinib se FA persistente com ibrutinib.
          </InlineWarning>

          {/* Bleeding */}
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mt-3 mb-2">
            Sangramento
          </p>
          <InlineWarning level="danger">
            Suspender BTKi <strong>3–7 dias antes</strong> de procedimentos ou cirurgias. Reiniciar após hemostasia adequada.
          </InlineWarning>

          {/* Hypertension */}
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mt-3 mb-2">
            Hipertensão (ibrutinib ~20%)
          </p>
          <InlineWarning level="caution">
            Monitorar PA regularmente. Tratamento padrão. Evitar verapamil/diltiazem se possível (interação CYP3A4).
          </InlineWarning>
        </EmergencySectionCard>

        {/* ── 3. Drug interactions ── */}
        <EmergencySectionCard
          title={t("interactions")}
          icon={<Pill size={14} className="text-purple-500 flex-shrink-0" />}
        >
          <InteractionRow
            drug="CYP3A4 Inibidores fortes"
            severity="avoid"
            detail="Cetoconazol, itraconazol, claritromicina — EVITAR ou reduzir dose do BTKi"
          />
          <InteractionRow
            drug="CYP3A4 Indutores"
            severity="avoid"
            detail="Rifampicina, fenitoína, carbamazepina — EVITAR"
          />
          <InteractionRow
            drug="Varfarina + BTKi"
            severity="avoid"
            detail="Risco aumentado de sangramento — EVITAR combinação"
          />
          <InteractionRow
            drug="IBP + Acalabrutinib"
            severity="caution"
            detail="Reduz absorção — tomar acalabrutinib com alimento ácido ou usar antiácido H2"
          />
        </EmergencySectionCard>

        {/* ── 4. Pre-surgery suspension ── */}
        <EmergencySectionCard
          title={t("preSurgery")}
          icon={<Scissors size={14} className="text-blue-500 flex-shrink-0" />}
        >
          <SuspensionTable />
        </EmergencySectionCard>

      </div>
    </main>
  );
}
