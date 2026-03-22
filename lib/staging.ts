export type BinetInput = {
  lymphoidAreas: number;
  hasAnemia: boolean;
  hasThrombocytopenia: boolean;
};

export type BinetResult = {
  stage: "A" | "B" | "C";
  risk: string;
  medianSurvivalYears: number;
};

export function getBinetStage(input: BinetInput): BinetResult {
  if (input.hasAnemia || input.hasThrombocytopenia) {
    return { stage: "C", risk: "high", medianSurvivalYears: 2 };
  }
  if (input.lymphoidAreas >= 3) {
    return { stage: "B", risk: "intermediate", medianSurvivalYears: 5 };
  }
  return { stage: "A", risk: "low", medianSurvivalYears: 15 };
}

export type RaiInput = {
  lymphocytosis: boolean;
  lymphadenopathy: boolean;
  organomegaly: boolean;
  anemia: boolean;
  thrombocytopenia: boolean;
};

export type RaiResult = {
  stage: "0" | "I" | "II" | "III" | "IV";
  risk: string;
  medianSurvivalYears: number;
};

export function getRaiStage(input: RaiInput): RaiResult {
  if (input.thrombocytopenia) return { stage: "IV", risk: "high", medianSurvivalYears: 1.5 };
  if (input.anemia) return { stage: "III", risk: "high", medianSurvivalYears: 1.5 };
  if (input.organomegaly) return { stage: "II", risk: "intermediate", medianSurvivalYears: 6 };
  if (input.lymphadenopathy) return { stage: "I", risk: "intermediate", medianSurvivalYears: 8 };
  return { stage: "0", risk: "low", medianSurvivalYears: 12.5 };
}
