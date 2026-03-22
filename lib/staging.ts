export type BinetInput = {
  lymphoidAreas: number;
  hasAnemia: boolean;
  hasThrombocytopenia: boolean;
};

export type BinetResult = {
  stage: "A" | "B" | "C";
  risk: string;
  medianSurvival: string;
};

export function getBinetStage(input: BinetInput): BinetResult {
  if (input.hasAnemia || input.hasThrombocytopenia) {
    return { stage: "C", risk: "high", medianSurvival: "2 years" };
  }
  if (input.lymphoidAreas >= 3) {
    return { stage: "B", risk: "intermediate", medianSurvival: "5 years" };
  }
  return { stage: "A", risk: "low", medianSurvival: "15 years" };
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
  medianSurvival: string;
};

export function getRaiStage(input: RaiInput): RaiResult {
  if (input.thrombocytopenia) return { stage: "IV", risk: "high", medianSurvival: "1.5 years" };
  if (input.anemia) return { stage: "III", risk: "high", medianSurvival: "1.5 years" };
  if (input.organomegaly) return { stage: "II", risk: "intermediate", medianSurvival: "6 years" };
  if (input.lymphadenopathy) return { stage: "I", risk: "intermediate", medianSurvival: "8 years" };
  return { stage: "0", risk: "low", medianSurvival: "12.5 years" };
}
