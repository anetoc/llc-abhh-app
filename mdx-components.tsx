import type { MDXComponents } from "mdx/types";
import { Flowchart } from "@/components/clinical/flowchart";
import { DrugCard } from "@/components/clinical/drug-card";
import { RampUpTable } from "@/components/clinical/ramp-up-table";
import { CriteriaComparison } from "@/components/clinical/criteria-comparison";
import { RecommendationCard } from "@/components/clinical/recommendation-card";
import { CollapsibleSection } from "@/components/clinical/collapsible-section";
import { KeyFact } from "@/components/clinical/key-fact";
import { SurvivalBar } from "@/components/clinical/survival-bar";
import { RiskBadge } from "@/components/clinical/risk-badge";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Flowchart,
    DrugCard,
    RampUpTable,
    CriteriaComparison,
    RecommendationCard,
    CollapsibleSection,
    KeyFact,
    SurvivalBar,
    RiskBadge,
  };
}
