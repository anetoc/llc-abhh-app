import { getBinetStage, getRaiStage } from "@/lib/staging";

describe("getBinetStage", () => {
  it("returns A for <3 areas without cytopenia", () => {
    expect(getBinetStage({ lymphoidAreas: 2, hasAnemia: false, hasThrombocytopenia: false }))
      .toEqual({ stage: "A", risk: "low", medianSurvival: "15 years" });
  });

  it("returns B for ≥3 areas without cytopenia", () => {
    expect(getBinetStage({ lymphoidAreas: 3, hasAnemia: false, hasThrombocytopenia: false }))
      .toEqual({ stage: "B", risk: "intermediate", medianSurvival: "5 years" });
  });

  it("returns C for anemia or thrombocytopenia", () => {
    expect(getBinetStage({ lymphoidAreas: 1, hasAnemia: true, hasThrombocytopenia: false }))
      .toEqual({ stage: "C", risk: "high", medianSurvival: "2 years" });
  });

  it("returns C for thrombocytopenia regardless of areas", () => {
    expect(getBinetStage({ lymphoidAreas: 0, hasAnemia: false, hasThrombocytopenia: true }).stage).toBe("C");
  });
});

describe("getRaiStage", () => {
  it("returns 0 for lymphocytosis only", () => {
    expect(getRaiStage({ lymphocytosis: true, lymphadenopathy: false, organomegaly: false, anemia: false, thrombocytopenia: false }).stage).toBe("0");
  });

  it("returns I for lymphadenopathy", () => {
    expect(getRaiStage({ lymphocytosis: true, lymphadenopathy: true, organomegaly: false, anemia: false, thrombocytopenia: false }).stage).toBe("I");
  });

  it("returns II for organomegaly", () => {
    expect(getRaiStage({ lymphocytosis: true, lymphadenopathy: false, organomegaly: true, anemia: false, thrombocytopenia: false }).stage).toBe("II");
  });

  it("returns III for anemia", () => {
    expect(getRaiStage({ lymphocytosis: true, lymphadenopathy: false, organomegaly: false, anemia: true, thrombocytopenia: false }).stage).toBe("III");
  });

  it("returns IV for thrombocytopenia", () => {
    expect(getRaiStage({ lymphocytosis: true, lymphadenopathy: false, organomegaly: false, anemia: false, thrombocytopenia: true }).stage).toBe("IV");
  });
});
