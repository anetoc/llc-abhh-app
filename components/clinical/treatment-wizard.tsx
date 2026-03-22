"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, RotateCcw, CheckCircle2, GitBranch, ChevronRight } from "lucide-react";
import {
  type WizardAnswers,
  type AnswerKey,
  type WizardStep,
  type WizardResult,
  getStepSequence,
  isComplete,
  computeResult,
} from "@/lib/treatment-wizard-data";

// ─── Progress dots ─────────────────────────────────────────────────────────────

function ProgressDots({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5" aria-hidden>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={[
            "rounded-full transition-all duration-300",
            i < current
              ? "w-2 h-2 bg-abhh-burgundy/60"
              : i === current
              ? "w-3 h-2 bg-abhh-burgundy"
              : "w-2 h-2 bg-gray-200 dark:bg-gray-700",
          ].join(" ")}
        />
      ))}
    </div>
  );
}

// ─── Option button ─────────────────────────────────────────────────────────────

function OptionButton({
  label,
  sublabel,
  selected,
  onClick,
}: {
  label: string;
  sublabel?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "w-full flex items-center justify-between gap-3 px-4 py-4 rounded-2xl border-2 text-left",
        "transition-all duration-200 active:scale-[0.98]",
        selected
          ? "border-abhh-burgundy bg-abhh-burgundy/5 dark:bg-abhh-burgundy/10"
          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-abhh-burgundy/40",
      ].join(" ")}
    >
      <div className="flex-1 min-w-0">
        <span
          className={[
            "block font-semibold text-sm leading-tight",
            selected
              ? "text-abhh-burgundy dark:text-red-400"
              : "text-gray-800 dark:text-gray-200",
          ].join(" ")}
        >
          {label}
        </span>
        {sublabel && (
          <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 leading-tight">
            {sublabel}
          </span>
        )}
      </div>
      <div
        className={[
          "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
          selected
            ? "border-abhh-burgundy bg-abhh-burgundy"
            : "border-gray-300 dark:border-gray-600",
        ].join(" ")}
      >
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </button>
  );
}

// ─── Result screen ─────────────────────────────────────────────────────────────

const GROUP_STYLES = {
  preferred: {
    border: "border-abhh-burgundy/30",
    bg: "bg-abhh-burgundy/5 dark:bg-abhh-burgundy/10",
    label: "text-abhh-burgundy dark:text-red-400",
    dot: "bg-abhh-burgundy",
  },
  alternative: {
    border: "border-blue-300 dark:border-blue-700",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    label: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  consider: {
    border: "border-amber-300 dark:border-amber-700",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    label: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
} as const;

function ResultScreen({
  result,
  onRestart,
  locale,
}: {
  result: WizardResult;
  onRestart: () => void;
  locale: string;
}) {
  const t = useTranslations("wizard");

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-1">
        <div className="w-9 h-9 rounded-xl bg-abhh-burgundy/10 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 size={20} className="text-abhh-burgundy" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-abhh-burgundy/70">
            {t("result")}
          </p>
          <h2 className="text-base font-extrabold text-gray-900 dark:text-gray-100 leading-tight">
            {result.isObservation ? t("results.observation") : t("results.preferred")}
          </h2>
        </div>
      </div>

      {/* Path tags */}
      <div className="flex flex-wrap gap-1.5 px-1">
        {result.pathLabels.map((label) => (
          <span
            key={label}
            className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700"
          >
            {label}
          </span>
        ))}
      </div>

      {/* Observation card */}
      {result.isObservation && (
        <div className="rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20 p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Watch &amp; Wait
            </span>
          </div>
          <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-100 leading-snug">
            {t("results.observationDetail")}
          </p>
        </div>
      )}

      {/* Recommendation groups */}
      {result.groups?.map((group) => {
        const styles = GROUP_STYLES[group.groupKey];
        return (
          <div
            key={group.groupKey}
            className={`rounded-2xl border-2 ${styles.border} ${styles.bg} p-4`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${styles.dot}`} />
              <span className={`text-[10px] font-bold uppercase tracking-wider ${styles.label}`}>
                {t(`results.${group.groupKey}`)}
              </span>
            </div>
            <ol className="flex flex-col gap-2">
              {group.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white/60 dark:bg-black/20 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-center">
                    <span className={`text-[9px] font-black ${styles.label}`}>{idx + 1}</span>
                  </span>
                  <span className="text-sm text-gray-800 dark:text-gray-200 leading-snug font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        );
      })}

      {/* Actions */}
      <div className="flex flex-col gap-2.5 mt-2">
        <Link
          href={`/${locale}/tratamento`}
          className="flex items-center justify-between px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-2">
            <GitBranch size={16} className="text-abhh-burgundy" />
            {t("seeFlowchart")}
          </div>
          <ChevronRight size={16} className="text-gray-400" />
        </Link>

        <button
          type="button"
          onClick={onRestart}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 border-abhh-burgundy/40 text-abhh-burgundy dark:text-red-400 text-sm font-bold active:scale-[0.98] transition-all hover:bg-abhh-burgundy/5"
        >
          <RotateCcw size={15} />
          {t("restart")}
        </button>
      </div>
    </div>
  );
}

// ─── Step card ─────────────────────────────────────────────────────────────────

function StepCard({
  step,
  stepIndex,
  totalSteps,
  currentAnswer,
  onAnswer,
}: {
  step: WizardStep;
  stepIndex: number;
  totalSteps: number;
  currentAnswer?: AnswerKey;
  onAnswer: (key: AnswerKey) => void;
}) {
  const t = useTranslations("wizard");

  return (
    <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Step indicator */}
      <div className="flex items-center justify-between px-1">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          {t("step")} {stepIndex + 1} {t("of")} {totalSteps}
        </span>
        <ProgressDots total={totalSteps} current={stepIndex} />
      </div>

      {/* Question */}
      <h2 className="text-[17px] font-extrabold text-gray-900 dark:text-gray-100 leading-snug px-1">
        {t(`questions.${step.questionKey}`)}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-2.5">
        {step.options.map((opt) => (
          <OptionButton
            key={opt.key}
            label={t(`options.${opt.labelKey}`)}
            sublabel={opt.sublabel}
            selected={currentAnswer === opt.key}
            onClick={() => onAnswer(opt.key)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main wizard ───────────────────────────────────────────────────────────────

export function TreatmentWizard() {
  const locale = useLocale();
  const t = useTranslations("wizard");

  const [answers, setAnswers] = useState<WizardAnswers>({});

  const steps = getStepSequence(answers);
  // The current step is the last one (first unanswered)
  const currentStepIndex = steps.length - 1;
  const currentStep = steps[currentStepIndex];

  // Estimate total steps dynamically (max 5 for first-line, 3 for relapse)
  const estimatedTotal =
    answers.line === "relapse"
      ? answers.relapseSymptomatic === "asymptomaticRelapse"
        ? 2
        : 3
      : answers.symptomatic === "no"
      ? 2
      : answers.tp53 === "yes"
      ? 4
      : 5;

  const done = isComplete(answers);
  const result: WizardResult | null = done ? computeResult(answers) : null;

  const handleAnswer = useCallback(
    (key: AnswerKey) => {
      setAnswers((prev) => {
        const next: WizardAnswers = { ...prev };

        // Map the current step id to the correct answers key
        if (currentStep.id === "line") {
          next.line = key;
          // Reset downstream when line changes
          delete next.symptomatic;
          delete next.tp53;
          delete next.fitness;
          delete next.ighv;
          delete next.relapseSymptomatic;
          delete next.relapseFitness;
        } else if (currentStep.id === "symptomatic") {
          next.symptomatic = key;
          delete next.tp53;
          delete next.fitness;
          delete next.ighv;
        } else if (currentStep.id === "tp53") {
          next.tp53 = key;
          delete next.fitness;
          delete next.ighv;
        } else if (currentStep.id === "fitness") {
          next.fitness = key;
          delete next.ighv;
        } else if (currentStep.id === "ighv") {
          next.ighv = key;
        } else if (currentStep.id === "relapseSymptomatic") {
          next.relapseSymptomatic = key;
          delete next.relapseFitness;
        } else if (currentStep.id === "relapseFitness") {
          next.relapseFitness = key;
        }

        return next;
      });
    },
    [currentStep]
  );

  const handleBack = useCallback(() => {
    setAnswers((prev) => {
      const next: WizardAnswers = { ...prev };
      // Remove the answer for the current step to go back one
      if (currentStep.id === "ighv") delete next.ighv;
      else if (currentStep.id === "fitness") delete next.fitness;
      else if (currentStep.id === "tp53") delete next.tp53;
      else if (currentStep.id === "symptomatic") delete next.symptomatic;
      else if (currentStep.id === "relapseFitness") delete next.relapseFitness;
      else if (currentStep.id === "relapseSymptomatic") delete next.relapseSymptomatic;
      else if (currentStep.id === "line") delete next.line;
      return next;
    });
  }, [currentStep]);

  const handleRestart = useCallback(() => {
    setAnswers({});
  }, []);

  // When done, get current step for "back from result"
  const lastStepId = done ? steps[steps.length - 1].id : currentStep.id;

  const handleBackFromResult = useCallback(() => {
    setAnswers((prev) => {
      const next: WizardAnswers = { ...prev };
      if (lastStepId === "ighv") delete next.ighv;
      else if (lastStepId === "fitness") delete next.fitness;
      else if (lastStepId === "tp53") delete next.tp53;
      else if (lastStepId === "symptomatic") delete next.symptomatic;
      else if (lastStepId === "relapseFitness") delete next.relapseFitness;
      else if (lastStepId === "relapseSymptomatic") delete next.relapseSymptomatic;
      else if (lastStepId === "line") delete next.line;
      return next;
    });
  }, [lastStepId]);

  // Determine current answer for current step (to show selected state)
  const getCurrentStepAnswer = (): AnswerKey | undefined => {
    if (!currentStep) return undefined;
    if (currentStep.id === "line") return answers.line;
    if (currentStep.id === "symptomatic") return answers.symptomatic;
    if (currentStep.id === "tp53") return answers.tp53;
    if (currentStep.id === "fitness") return answers.fitness;
    if (currentStep.id === "ighv") return answers.ighv;
    if (currentStep.id === "relapseSymptomatic") return answers.relapseSymptomatic;
    if (currentStep.id === "relapseFitness") return answers.relapseFitness;
    return undefined;
  };

  return (
    <main className="min-h-screen pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        {(currentStepIndex > 0 || done) ? (
          <button
            type="button"
            onClick={done ? handleBackFromResult : handleBack}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-abhh-burgundy active:scale-95 transition-transform flex-shrink-0"
            aria-label={t("back")}
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
        ) : (
          <Link
            href={`/${locale}`}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 active:scale-95 transition-all hover:text-abhh-burgundy flex-shrink-0"
            aria-label="Voltar ao início"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </Link>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[2px] text-abhh-burgundy/60">
            {t("subtitle")}
          </p>
          <h1 className="text-base font-extrabold text-gray-900 dark:text-gray-100 truncate">
            {t("title")}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-2">
        {done && result ? (
          <ResultScreen
            result={result}
            onRestart={handleRestart}
            locale={locale}
          />
        ) : (
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-full">
              <StepCard
                step={currentStep}
                stepIndex={currentStepIndex}
                totalSteps={estimatedTotal}
                currentAnswer={getCurrentStepAnswer()}
                onAnswer={handleAnswer}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
