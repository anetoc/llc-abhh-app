import { calculateCLLIPI, getRiskGroup, type CLLIPIFactors } from "@/lib/cll-ipi";

describe("calculateCLLIPI", () => {
  it("returns 0 for all negative factors", () => {
    const factors: CLLIPIFactors = {
      ageOver65: false, binetBCOrRaiIIV: false, b2mOver3_5: false,
      ighvUnmutated: false, del17pOrTP53: false,
    };
    expect(calculateCLLIPI(factors)).toBe(0);
  });

  it("returns 10 for all positive factors", () => {
    const factors: CLLIPIFactors = {
      ageOver65: true, binetBCOrRaiIIV: true, b2mOver3_5: true,
      ighvUnmutated: true, del17pOrTP53: true,
    };
    expect(calculateCLLIPI(factors)).toBe(10);
  });

  it("weights TP53/del17p as 4 points", () => {
    const factors: CLLIPIFactors = {
      ageOver65: false, binetBCOrRaiIIV: false, b2mOver3_5: false,
      ighvUnmutated: false, del17pOrTP53: true,
    };
    expect(calculateCLLIPI(factors)).toBe(4);
  });

  it("weights IGHV unmutated as 2 points", () => {
    const factors: CLLIPIFactors = {
      ageOver65: false, binetBCOrRaiIIV: false, b2mOver3_5: false,
      ighvUnmutated: true, del17pOrTP53: false,
    };
    expect(calculateCLLIPI(factors)).toBe(2);
  });

  it("weights β2M >3.5 as 2 points", () => {
    const factors: CLLIPIFactors = {
      ageOver65: false, binetBCOrRaiIIV: false, b2mOver3_5: true,
      ighvUnmutated: false, del17pOrTP53: false,
    };
    expect(calculateCLLIPI(factors)).toBe(2);
  });
});

describe("getRiskGroup", () => {
  it("returns Low for score 0", () => {
    expect(getRiskGroup(0)).toEqual({
      group: "low", survival5yr: "93.2%", survivalCI: "90.5–96.0",
    });
  });
  it("returns Low for score 1", () => { expect(getRiskGroup(1).group).toBe("low"); });
  it("returns Intermediate for score 2", () => { expect(getRiskGroup(2).group).toBe("intermediate"); });
  it("returns High for score 4", () => { expect(getRiskGroup(4).group).toBe("high"); });
  it("returns Very High for score 7", () => { expect(getRiskGroup(7).group).toBe("veryHigh"); });
  it("returns Very High for score 10", () => { expect(getRiskGroup(10).group).toBe("veryHigh"); });
});
