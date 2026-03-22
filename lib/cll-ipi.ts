export type CLLIPIFactors = {
  ageOver65: boolean;
  binetBCOrRaiIIV: boolean;
  b2mOver3_5: boolean;     // β2-microglobulin > 3.5 mg/L
  ighvUnmutated: boolean;
  del17pOrTP53: boolean;
};

export function calculateCLLIPI(factors: CLLIPIFactors): number {
  let score = 0;
  if (factors.ageOver65) score += 1;
  if (factors.binetBCOrRaiIIV) score += 1;
  if (factors.b2mOver3_5) score += 2;
  if (factors.ighvUnmutated) score += 2;
  if (factors.del17pOrTP53) score += 4;
  return score;
}

export type RiskGroup = "low" | "intermediate" | "high" | "veryHigh";

export type RiskResult = {
  group: RiskGroup;
  survival5yr: string;
  survivalCI: string;  // Note: uses en-dash (–) not hyphen (-)
};

export function getRiskGroup(score: number): RiskResult {
  if (score <= 1) return { group: "low", survival5yr: "93.2%", survivalCI: "90.5–96.0" };
  if (score <= 3) return { group: "intermediate", survival5yr: "79.3%", survivalCI: "75.5–83.2" };
  if (score <= 6) return { group: "high", survival5yr: "63.3%", survivalCI: "57.9–68.8" };
  return { group: "veryHigh", survival5yr: "23.3%", survivalCI: "12.5–34.1" };
}
