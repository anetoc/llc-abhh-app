// Treatment Decision Wizard — data and logic
// Based on ABHH/BGCLL CLL Consensus 2025, Figure 1 (first-line and relapse flowchart)

export type AnswerKey =
  | "firstLine"
  | "relapse"
  | "yes"
  | "no"
  | "notAssessed"
  | "fit"
  | "unfit"
  | "mutated"
  | "unmutated"
  | "asymptomaticRelapse"
  | "symptomaticRelapse";

export type StepId =
  | "line"
  | "symptomatic"
  | "tp53"
  | "fitness"
  | "ighv"
  | "relapseSymptomatic"
  | "relapseFitness";

export interface WizardOption {
  key: AnswerKey;
  /** i18n message key under wizard.options.* */
  labelKey: string;
  /** Optional sublabel shown below the main label */
  sublabel?: string;
}

export interface WizardStep {
  id: StepId;
  /** i18n message key under wizard.questions.* */
  questionKey: string;
  options: WizardOption[];
}

export interface RecommendationGroup {
  /** i18n key: wizard.results.preferred | alternative | consider */
  groupKey: "preferred" | "alternative" | "consider";
  items: string[];
}

export interface WizardResult {
  /** i18n key under wizard.results.* (for "observation" special case) */
  isObservation?: boolean;
  groups?: RecommendationGroup[];
  /** Path summary tags shown on result screen */
  pathLabels: string[];
}

// ─── Step definitions ─────────────────────────────────────────────────────────

export const STEP_LINE: WizardStep = {
  id: "line",
  questionKey: "line",
  options: [
    { key: "firstLine", labelKey: "firstLine" },
    { key: "relapse", labelKey: "relapse" },
  ],
};

export const STEP_SYMPTOMATIC: WizardStep = {
  id: "symptomatic",
  questionKey: "symptomatic",
  options: [
    { key: "yes", labelKey: "yes", sublabel: "Binet C / Rai III-IV / critérios BGCLL" },
    { key: "no", labelKey: "no" },
  ],
};

export const STEP_TP53: WizardStep = {
  id: "tp53",
  questionKey: "tp53",
  options: [
    { key: "yes", labelKey: "yes" },
    { key: "no", labelKey: "no" },
    { key: "notAssessed", labelKey: "notAssessed" },
  ],
};

export const STEP_FITNESS: WizardStep = {
  id: "fitness",
  questionKey: "fitness",
  options: [
    { key: "fit", labelKey: "fit", sublabel: "CIRS ≤6, ClCr >70 mL/min" },
    { key: "unfit", labelKey: "unfit", sublabel: "CIRS >6 ou ClCr ≤70 mL/min" },
  ],
};

export const STEP_IGHV: WizardStep = {
  id: "ighv",
  questionKey: "ighv",
  options: [
    { key: "mutated", labelKey: "mutated", sublabel: "≥2% de divergência da linha germinativa" },
    { key: "unmutated", labelKey: "unmutated", sublabel: "<2% de divergência" },
    { key: "notAssessed", labelKey: "notAssessed" },
  ],
};

export const STEP_RELAPSE_SYMPTOMATIC: WizardStep = {
  id: "relapseSymptomatic",
  questionKey: "relapseSymptomatic",
  options: [
    { key: "asymptomaticRelapse", labelKey: "asymptomaticRelapse" },
    { key: "symptomaticRelapse", labelKey: "symptomaticRelapse" },
  ],
};

export const STEP_RELAPSE_FITNESS: WizardStep = {
  id: "relapseFitness",
  questionKey: "fitness",
  options: STEP_FITNESS.options,
};

// ─── Answers state type ────────────────────────────────────────────────────────

export interface WizardAnswers {
  line?: AnswerKey;
  symptomatic?: AnswerKey;
  tp53?: AnswerKey;
  fitness?: AnswerKey;
  ighv?: AnswerKey;
  relapseSymptomatic?: AnswerKey;
  relapseFitness?: AnswerKey;
}

// ─── Step sequencing ──────────────────────────────────────────────────────────

/**
 * Returns the ordered list of steps that should be shown given the answers
 * collected so far. Stops at the first unanswered step so the caller knows
 * which step to show next.
 */
export function getStepSequence(answers: WizardAnswers): WizardStep[] {
  const steps: WizardStep[] = [STEP_LINE];

  if (!answers.line) return steps;

  if (answers.line === "firstLine") {
    steps.push(STEP_SYMPTOMATIC);
    if (!answers.symptomatic) return steps;

    // Watch & Wait — no further steps needed
    if (answers.symptomatic === "no") return steps;

    steps.push(STEP_TP53);
    if (!answers.tp53) return steps;

    steps.push(STEP_FITNESS);
    if (!answers.fitness) return steps;

    // IGHV only asked when no TP53/del17p
    if (answers.tp53 === "no" || answers.tp53 === "notAssessed") {
      steps.push(STEP_IGHV);
      if (!answers.ighv) return steps;
    }
  } else {
    // Relapse
    steps.push(STEP_RELAPSE_SYMPTOMATIC);
    if (!answers.relapseSymptomatic) return steps;

    // Asymptomatic relapse → observe, no further steps
    if (answers.relapseSymptomatic === "asymptomaticRelapse") return steps;

    steps.push(STEP_RELAPSE_FITNESS);
    if (!answers.relapseFitness) return steps;
  }

  return steps;
}

/**
 * Returns true when all required questions have been answered
 * and a result can be computed.
 */
export function isComplete(answers: WizardAnswers): boolean {
  if (!answers.line) return false;

  if (answers.line === "firstLine") {
    if (!answers.symptomatic) return false;
    if (answers.symptomatic === "no") return true; // Watch & Wait
    if (!answers.tp53) return false;
    if (!answers.fitness) return false;
    // IGHV only required when tp53 is absent
    if (answers.tp53 === "no" || answers.tp53 === "notAssessed") {
      if (!answers.ighv) return false;
    }
    return true;
  }

  // Relapse
  if (!answers.relapseSymptomatic) return false;
  if (answers.relapseSymptomatic === "asymptomaticRelapse") return true;
  if (!answers.relapseFitness) return false;
  return true;
}

// ─── Result computation ────────────────────────────────────────────────────────

export function computeResult(answers: WizardAnswers): WizardResult | null {
  if (!isComplete(answers)) return null;

  // ── Watch & Wait ─────────────────────────────────────────────────────────
  if (answers.line === "firstLine" && answers.symptomatic === "no") {
    return {
      isObservation: true,
      pathLabels: ["1ª Linha", "Assintomático"],
    };
  }

  // ── Asymptomatic relapse ──────────────────────────────────────────────────
  if (answers.relapseSymptomatic === "asymptomaticRelapse") {
    return {
      isObservation: true,
      pathLabels: ["Recaída", "Assintomática"],
    };
  }

  // ── First-line, TP53/del17p positive ─────────────────────────────────────
  if (answers.line === "firstLine" && answers.tp53 === "yes") {
    return {
      pathLabels: ["1ª Linha", "TP53/del17p+", answers.fitness === "fit" ? "Fit" : "Unfit"],
      groups: [
        {
          groupKey: "preferred",
          items: [
            "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
            "Venetoclax + Obinutuzumab",
            "Venetoclax + Ibrutinib",
          ],
        },
      ],
    };
  }

  // ── First-line, Fit ───────────────────────────────────────────────────────
  if (answers.line === "firstLine" && answers.fitness === "fit") {
    if (answers.ighv === "mutated") {
      return {
        pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Fit", "IGHV Mutado"],
        groups: [
          {
            groupKey: "preferred",
            items: [
              "Venetoclax + Obinutuzumab",
              "Venetoclax + Ibrutinib",
              "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
            ],
          },
          {
            groupKey: "alternative",
            items: ["FCR ou BR (pacientes < 65 anos, sem comorbidades significativas)"],
          },
        ],
      };
    }

    if (answers.ighv === "unmutated") {
      return {
        pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Fit", "IGHV Não Mutado"],
        groups: [
          {
            groupKey: "preferred",
            items: [
              "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
              "Venetoclax + Obinutuzumab",
              "Venetoclax + Ibrutinib",
            ],
          },
        ],
      };
    }

    // IGHV not assessed — provide general fit recommendations
    return {
      pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Fit", "IGHV Não Avaliado"],
      groups: [
        {
          groupKey: "preferred",
          items: [
            "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
            "Venetoclax + Obinutuzumab",
            "Venetoclax + Ibrutinib",
          ],
        },
        {
          groupKey: "consider",
          items: ["Avaliar status IGHV para decisão mais personalizada"],
        },
      ],
    };
  }

  // ── First-line, Unfit ─────────────────────────────────────────────────────
  if (answers.line === "firstLine" && answers.fitness === "unfit") {
    if (answers.ighv === "mutated") {
      return {
        pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Unfit", "IGHV Mutado"],
        groups: [
          {
            groupKey: "preferred",
            items: [
              "Venetoclax + Obinutuzumab",
              "Venetoclax + Ibrutinib",
            ],
          },
          {
            groupKey: "alternative",
            items: ["Clorambucil + Obinutuzumab"],
          },
        ],
      };
    }

    if (answers.ighv === "unmutated") {
      return {
        pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Unfit", "IGHV Não Mutado"],
        groups: [
          {
            groupKey: "preferred",
            items: [
              "Venetoclax + Obinutuzumab",
              "Venetoclax + Ibrutinib",
              "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
            ],
          },
        ],
      };
    }

    // IGHV not assessed
    return {
      pathLabels: ["1ª Linha", "Sintomático", "TP53–", "Unfit", "IGHV Não Avaliado"],
      groups: [
        {
          groupKey: "preferred",
          items: [
            "Venetoclax + Obinutuzumab",
            "Venetoclax + Ibrutinib",
            "Ibrutinib / Acalabrutinib ± Obinutuzumab / Zanubrutinib",
          ],
        },
        {
          groupKey: "consider",
          items: ["Avaliar status IGHV para melhor personalização"],
        },
      ],
    };
  }

  // ── Relapse, Fit ──────────────────────────────────────────────────────────
  if (answers.line === "relapse" && answers.relapseFitness === "fit") {
    return {
      pathLabels: ["Recaída", "Sintomática", "Fit"],
      groups: [
        {
          groupKey: "preferred",
          items: [
            "Venetoclax + Rituximab",
            "Ibrutinib / Acalabrutinib / Zanubrutinib",
          ],
        },
        {
          groupKey: "consider",
          items: [
            "Pirtobrutinib após falha de iBTK e iBCL2",
            "Transplante alogênico em casos selecionados",
            "CAR-T (contexto de ensaio clínico ou programa de acesso)",
          ],
        },
      ],
    };
  }

  // ── Relapse, Unfit ────────────────────────────────────────────────────────
  if (answers.line === "relapse" && answers.relapseFitness === "unfit") {
    return {
      pathLabels: ["Recaída", "Sintomática", "Unfit"],
      groups: [
        {
          groupKey: "preferred",
          items: [
            "Venetoclax + Rituximab",
            "Ibrutinib / Acalabrutinib / Zanubrutinib",
          ],
        },
        {
          groupKey: "consider",
          items: ["Pirtobrutinib após falha de iBTK e iBCL2"],
        },
      ],
    };
  }

  return null;
}
