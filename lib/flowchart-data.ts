export type FlowNode = {
  id: string;
  type: "decision" | "action" | "result" | "observation";
  label: string;
  detail?: string;
  children?: { condition: string; nodes: FlowNode[] }[];
};

// ─── Portuguese ───────────────────────────────────────────────────────────────

export const firstLineFlowchartPT: FlowNode[] = [
  {
    id: "fl-start",
    type: "decision",
    label: "Paciente com Binet C / Rai III–IV / sintomático?",
    detail:
      "Critérios de indicação de tratamento: falência medular, esplenomegalia progressiva/sintomática, linfadenopatia massiva/progressiva, linfocitose progressiva, citopenias autoimunes, doença extraganglionar sintomática ou sintomas constitucionais.",
    children: [
      {
        condition: "Não — Binet A–B, Rai 0–II, assintomático",
        nodes: [
          {
            id: "fl-observation",
            type: "observation",
            label: "Observação (Watch & Wait)",
            detail:
              "Pacientes assintomáticos em estágios iniciais não se beneficiam de tratamento precoce. Monitorização regular a cada 3–6 meses.",
          },
        ],
      },
      {
        condition: "Sim — indicação de tratamento",
        nodes: [
          {
            id: "fl-tp53",
            type: "decision",
            label: "del(17p) ou mutação TP53?",
            detail:
              "Avaliar por FISH para del(17p) e sequenciamento de TP53. Presença de qualquer uma dessas alterações define alto risco e contraindicação a quimioterapia.",
            children: [
              {
                condition: "Sim — del(17p) e/ou TP53 mutado",
                nodes: [
                  {
                    id: "fl-tp53-treatment",
                    type: "result",
                    label:
                      "Ibrutinibe / Acalabrutinibe ± Obinutuzumabe · Zanubrutinibe · Venetoclax + Obinutuzumabe · Venetoclax + Ibrutinibe",
                    detail:
                      "Inibidores de BTK e venetoclax são recomendados independentemente do status de IGHV. Quimioterapia é contraindicada. Preferir regime de tempo fixo (venetoclax + G) quando possível para facilitar eventual resposta avaliável.",
                  },
                ],
              },
              {
                condition: "Não — TP53/del(17p) negativo",
                nodes: [
                  {
                    id: "fl-fitness",
                    type: "decision",
                    label: "Paciente Go-go / Fit?",
                    detail:
                      "Avaliação de aptidão física: escores de comorbidade (CIRS), função renal (ClCr ≥70 mL/min = fit), performance status e fragilidade. Go-go/Fit: sem comorbidades significativas. Slow-go/Unfit: comorbidades moderadas ou ClCr <70.",
                    children: [
                      {
                        condition: "Sim — Go-go/Fit",
                        nodes: [
                          {
                            id: "fl-fit-ighv",
                            type: "decision",
                            label: "IGHV mutado?",
                            detail:
                              "Mutação de IGHV (≥2% de divergência da linha germinativa) é fator preditivo de melhor resposta a quimioterapia e define a escolha terapêutica em pacientes fit sem del(17p)/TP53.",
                            children: [
                              {
                                condition: "Sim — IGHV mutado",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumabe · Venetoclax + Ibrutinibe · Ibrutinibe/Acalabrutinibe ± Obinutuzumabe/Zanubrutinibe · FCR ou BR (< 65 anos)",
                                    detail:
                                      "FCR (fludarabina + ciclofosfamida + rituximabe) é uma opção em pacientes jovens (<65 anos) fit com IGHV mutado, podendo oferecer remissões de longa duração. Venetoclax + obinutuzumabe é o regime de tempo fixo preferido. BTKi oferecem controle contínuo sem data de término definida.",
                                  },
                                ],
                              },
                              {
                                condition: "Não — IGHV não mutado",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Ibrutinibe/Acalabrutinibe ± Obinutuzumabe/Zanubrutinibe · Venetoclax + Obinutuzumabe · Venetoclax + Ibrutinibe",
                                    detail:
                                      "IGHV não mutado confere menor benefício de FCR/BR. Preferir BTKi ou venetoclax + obinutuzumabe como primeira linha. Venetoclax + ibrutinibe é opção sem quimioterapia com regime de tempo fixo.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        condition: "Não — Slow-go/Unfit",
                        nodes: [
                          {
                            id: "fl-unfit-ighv",
                            type: "decision",
                            label: "IGHV mutado?",
                            detail:
                              "Em pacientes unfit, quimioterapia intensiva (FCR) não é adequada. A escolha ainda considera IGHV para definir entre venetoclax + G (tempo fixo) ou BTKi (contínuo).",
                            children: [
                              {
                                condition: "Sim — IGHV mutado",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumabe · Venetoclax + Ibrutinibe · Clorambucil + Obinutuzumabe",
                                    detail:
                                      "Venetoclax + obinutuzumabe (12 ciclos, regime de tempo fixo) é preferido em unfit com IGHV mutado. Clorambucil + obinutuzumabe é alternativa para pacientes com contraindicação a venetoclax.",
                                  },
                                ],
                              },
                              {
                                condition: "Não — IGHV não mutado",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumabe · Venetoclax + Ibrutinibe · Ibrutinibe/Acalabrutinibe ± Obinutuzumabe/Zanubrutinibe",
                                    detail:
                                      "Em pacientes unfit com IGHV não mutado, BTKi em monoterapia contínua ou venetoclax + obinutuzumabe são as opções de primeira escolha. Clorambucil + G tem eficácia menor neste grupo.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const furtherLinesFlowchartPT: FlowNode[] = [
  {
    id: "rl-start",
    type: "decision",
    label: "Recaída sintomática? (critérios restritivos)",
    detail:
      "Recaída assintomática não requer tratamento imediato. A indicação de re-tratamento segue critérios semelhantes à primeira linha (iwCLL/BGCLL), com atenção ao intervalo livre de progressão e terapias prévias utilizadas.",
    children: [
      {
        condition: "Não — recaída assintomática",
        nodes: [
          {
            id: "rl-observation",
            type: "observation",
            label: "Observação (Watch & Wait)",
            detail:
              "Monitorizar regularmente. Reavaliar indicação de tratamento a cada 3 meses ou na progressão dos sintomas.",
          },
        ],
      },
      {
        condition: "Sim — recaída sintomática",
        nodes: [
          {
            id: "rl-fitness",
            type: "decision",
            label: "Paciente Go-go/Fit?",
            detail:
              "Reavaliação de aptidão física no momento da recaída. Considerar toxicidades de linhas prévias e intervalo de remissão (curto <24 meses = alto risco).",
            children: [
              {
                condition: "Sim — Go-go/Fit",
                nodes: [
                  {
                    id: "rl-fit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximabe · Ibrutinibe/Acalabrutinibe/Zanubrutinibe · Pirtobrutinibe (após falha iBTK + iBCL2) · Considerar alo-TCTH ou CAR-T",
                    detail:
                      "Venetoclax + rituximabe (24 ciclos) é opção se não houve exposição prévia a venetoclax. BTKi de nova geração (acalabrutinibe, zanubrutinibe) têm melhor perfil de segurança cardiovascular. Pirtobrutinibe (BTKi não-covalente) após falha de BTKi covalente e BCL-2i. Alo-TCTH e CAR-T são opções em pacientes fit com doença de alto risco.",
                  },
                ],
              },
              {
                condition: "Não — Slow-go/Unfit",
                nodes: [
                  {
                    id: "rl-unfit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximabe · Ibrutinibe/Acalabrutinibe/Zanubrutinibe · Pirtobrutinibe (após falha iBTK + iBCL2)",
                    detail:
                      "Mesmas opções principais, com BTKi e venetoclax + rituximabe ajustados à tolerância. Pirtobrutinibe indicado após exposição e falha a BTKi covalente e venetoclax. Alo-TCTH geralmente não aplicável.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

// ─── English ──────────────────────────────────────────────────────────────────

export const firstLineFlowchartEN: FlowNode[] = [
  {
    id: "fl-start",
    type: "decision",
    label: "Patient with Binet C / Rai III–IV / symptomatic?",
    detail:
      "Treatment indication criteria: bone marrow failure, progressive/symptomatic splenomegaly, massive/progressive lymphadenopathy, progressive lymphocytosis, autoimmune cytopenias, symptomatic extranodal disease, or constitutional symptoms.",
    children: [
      {
        condition: "No — Binet A–B, Rai 0–II, asymptomatic",
        nodes: [
          {
            id: "fl-observation",
            type: "observation",
            label: "Observation (Watch & Wait)",
            detail:
              "Asymptomatic patients in early stages do not benefit from early treatment. Regular monitoring every 3–6 months.",
          },
        ],
      },
      {
        condition: "Yes — treatment indication",
        nodes: [
          {
            id: "fl-tp53",
            type: "decision",
            label: "del(17p) or TP53 mutation?",
            detail:
              "Evaluate by FISH for del(17p) and TP53 sequencing. The presence of either alteration defines high risk and contraindication to chemotherapy.",
            children: [
              {
                condition: "Yes — del(17p) and/or TP53 mutated",
                nodes: [
                  {
                    id: "fl-tp53-treatment",
                    type: "result",
                    label:
                      "Ibrutinib / Acalabrutinib ± Obinutuzumab · Zanubrutinib · Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib",
                    detail:
                      "BTK inhibitors and venetoclax are recommended regardless of IGHV status. Chemotherapy is contraindicated. Prefer fixed-duration regimen (venetoclax + G) when possible to facilitate eventual measurable response.",
                  },
                ],
              },
              {
                condition: "No — TP53/del(17p) negative",
                nodes: [
                  {
                    id: "fl-fitness",
                    type: "decision",
                    label: "Patient Go-go / Fit?",
                    detail:
                      "Physical fitness assessment: comorbidity scores (CIRS), renal function (CrCl ≥70 mL/min = fit), performance status, and frailty. Go-go/Fit: no significant comorbidities. Slow-go/Unfit: moderate comorbidities or CrCl <70.",
                    children: [
                      {
                        condition: "Yes — Go-go/Fit",
                        nodes: [
                          {
                            id: "fl-fit-ighv",
                            type: "decision",
                            label: "IGHV mutated?",
                            detail:
                              "IGHV mutation (≥2% divergence from germline) is a predictive factor for better response to chemotherapy and defines the therapeutic choice in fit patients without del(17p)/TP53.",
                            children: [
                              {
                                condition: "Yes — IGHV mutated",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib · FCR or BR (< 65 years)",
                                    detail:
                                      "FCR (fludarabine + cyclophosphamide + rituximab) is an option in young fit patients (<65 years) with mutated IGHV, offering potential long-duration remissions. Venetoclax + obinutuzumab is the preferred fixed-duration regimen. BTKi provide continuous control without a defined end date.",
                                  },
                                ],
                              },
                              {
                                condition: "No — IGHV unmutated",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib · Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib",
                                    detail:
                                      "Unmutated IGHV confers less benefit from FCR/BR. Prefer BTKi or venetoclax + obinutuzumab as first line. Venetoclax + ibrutinib is a chemotherapy-free fixed-duration option.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        condition: "No — Slow-go/Unfit",
                        nodes: [
                          {
                            id: "fl-unfit-ighv",
                            type: "decision",
                            label: "IGHV mutated?",
                            detail:
                              "In unfit patients, intensive chemotherapy (FCR) is not appropriate. The choice still considers IGHV to decide between venetoclax + G (fixed-duration) or BTKi (continuous).",
                            children: [
                              {
                                condition: "Yes — IGHV mutated",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Chlorambucil + Obinutuzumab",
                                    detail:
                                      "Venetoclax + obinutuzumab (12 cycles, fixed-duration regimen) is preferred in unfit patients with mutated IGHV. Chlorambucil + obinutuzumab is an alternative for patients with contraindication to venetoclax.",
                                  },
                                ],
                              },
                              {
                                condition: "No — IGHV unmutated",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib",
                                    detail:
                                      "In unfit patients with unmutated IGHV, continuous BTKi monotherapy or venetoclax + obinutuzumab are the first-choice options. Chlorambucil + G has lower efficacy in this group.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const furtherLinesFlowchartEN: FlowNode[] = [
  {
    id: "rl-start",
    type: "decision",
    label: "Symptomatic relapse? (restrictive criteria)",
    detail:
      "Asymptomatic relapse does not require immediate treatment. Re-treatment indication follows criteria similar to first line (iwCLL/BGCLL), with attention to progression-free interval and prior therapies used.",
    children: [
      {
        condition: "No — asymptomatic relapse",
        nodes: [
          {
            id: "rl-observation",
            type: "observation",
            label: "Observation (Watch & Wait)",
            detail:
              "Monitor regularly. Reassess treatment indication every 3 months or upon symptom progression.",
          },
        ],
      },
      {
        condition: "Yes — symptomatic relapse",
        nodes: [
          {
            id: "rl-fitness",
            type: "decision",
            label: "Patient Go-go/Fit?",
            detail:
              "Re-assessment of physical fitness at the time of relapse. Consider toxicities from prior lines and remission interval (short <24 months = high risk).",
            children: [
              {
                condition: "Yes — Go-go/Fit",
                nodes: [
                  {
                    id: "rl-fit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximab · Ibrutinib/Acalabrutinib/Zanubrutinib · Pirtobrutinib (after BTKi + BCL-2i failure) · Consider allo-SCT or CAR-T",
                    detail:
                      "Venetoclax + rituximab (24 cycles) is an option if there was no prior venetoclax exposure. Next-generation BTKi (acalabrutinib, zanubrutinib) have a better cardiovascular safety profile. Pirtobrutinib (non-covalent BTKi) after failure of covalent BTKi and BCL-2i. Allo-SCT and CAR-T are options in fit patients with high-risk disease.",
                  },
                ],
              },
              {
                condition: "No — Slow-go/Unfit",
                nodes: [
                  {
                    id: "rl-unfit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximab · Ibrutinib/Acalabrutinib/Zanubrutinib · Pirtobrutinib (after BTKi + BCL-2i failure)",
                    detail:
                      "Same main options, with BTKi and venetoclax + rituximab adjusted to tolerability. Pirtobrutinib indicated after exposure and failure to covalent BTKi and venetoclax. Allo-SCT generally not applicable.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

// ─── Spanish ──────────────────────────────────────────────────────────────────

export const firstLineFlowchartES: FlowNode[] = [
  {
    id: "fl-start",
    type: "decision",
    label: "¿Paciente con Binet C / Rai III–IV / sintomático?",
    detail:
      "Criterios de indicación de tratamiento: insuficiencia medular, esplenomegalia progresiva/sintomática, linfadenopatía masiva/progresiva, linfocitosis progresiva, citopenias autoinmunes, enfermedad extraganglionar sintomática o síntomas constitucionales.",
    children: [
      {
        condition: "No — Binet A–B, Rai 0–II, asintomático",
        nodes: [
          {
            id: "fl-observation",
            type: "observation",
            label: "Observación (Watch & Wait)",
            detail:
              "Los pacientes asintomáticos en estadios iniciales no se benefician del tratamiento precoz. Monitorización regular cada 3–6 meses.",
          },
        ],
      },
      {
        condition: "Sí — indicación de tratamiento",
        nodes: [
          {
            id: "fl-tp53",
            type: "decision",
            label: "¿del(17p) o mutación TP53?",
            detail:
              "Evaluar mediante FISH para del(17p) y secuenciación de TP53. La presencia de cualquiera de estas alteraciones define alto riesgo y contraindicación a quimioterapia.",
            children: [
              {
                condition: "Sí — del(17p) y/o TP53 mutado",
                nodes: [
                  {
                    id: "fl-tp53-treatment",
                    type: "result",
                    label:
                      "Ibrutinib / Acalabrutinib ± Obinutuzumab · Zanubrutinib · Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib",
                    detail:
                      "Los inhibidores de BTK y venetoclax están recomendados independientemente del estado de IGHV. La quimioterapia está contraindicada. Preferir régimen de duración fija (venetoclax + G) cuando sea posible para facilitar eventual respuesta evaluable.",
                  },
                ],
              },
              {
                condition: "No — TP53/del(17p) negativo",
                nodes: [
                  {
                    id: "fl-fitness",
                    type: "decision",
                    label: "¿Paciente Go-go / Fit?",
                    detail:
                      "Evaluación de aptitud física: puntuaciones de comorbilidad (CIRS), función renal (ClCr ≥70 mL/min = apto), estado funcional y fragilidad. Go-go/Fit: sin comorbilidades significativas. Slow-go/Unfit: comorbilidades moderadas o ClCr <70.",
                    children: [
                      {
                        condition: "Sí — Go-go/Fit",
                        nodes: [
                          {
                            id: "fl-fit-ighv",
                            type: "decision",
                            label: "¿IGHV mutado?",
                            detail:
                              "La mutación de IGHV (≥2% de divergencia de la línea germinal) es un factor predictivo de mejor respuesta a quimioterapia y define la elección terapéutica en pacientes aptos sin del(17p)/TP53.",
                            children: [
                              {
                                condition: "Sí — IGHV mutado",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib · FCR o BR (< 65 años)",
                                    detail:
                                      "FCR (fludarabina + ciclofosfamida + rituximab) es una opción en pacientes jóvenes (<65 años) aptos con IGHV mutado, pudiendo ofrecer remisiones de larga duración. Venetoclax + obinutuzumab es el régimen de duración fija preferido. Los BTKi ofrecen control continuo sin fecha de término definida.",
                                  },
                                ],
                              },
                              {
                                condition: "No — IGHV no mutado",
                                nodes: [
                                  {
                                    id: "fl-fit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib · Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib",
                                    detail:
                                      "El IGHV no mutado confiere menor beneficio de FCR/BR. Preferir BTKi o venetoclax + obinutuzumab como primera línea. Venetoclax + ibrutinib es una opción sin quimioterapia con régimen de duración fija.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        condition: "No — Slow-go/Unfit",
                        nodes: [
                          {
                            id: "fl-unfit-ighv",
                            type: "decision",
                            label: "¿IGHV mutado?",
                            detail:
                              "En pacientes no aptos, la quimioterapia intensiva (FCR) no es adecuada. La elección aún considera IGHV para decidir entre venetoclax + G (duración fija) o BTKi (continuo).",
                            children: [
                              {
                                condition: "Sí — IGHV mutado",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-mut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Clorambucil + Obinutuzumab",
                                    detail:
                                      "Venetoclax + obinutuzumab (12 ciclos, régimen de duración fija) es preferido en pacientes no aptos con IGHV mutado. Clorambucil + obinutuzumab es alternativa para pacientes con contraindicación a venetoclax.",
                                  },
                                ],
                              },
                              {
                                condition: "No — IGHV no mutado",
                                nodes: [
                                  {
                                    id: "fl-unfit-ighv-unmut",
                                    type: "result",
                                    label:
                                      "Venetoclax + Obinutuzumab · Venetoclax + Ibrutinib · Ibrutinib/Acalabrutinib ± Obinutuzumab/Zanubrutinib",
                                    detail:
                                      "En pacientes no aptos con IGHV no mutado, la monoterapia continua con BTKi o venetoclax + obinutuzumab son las opciones de primera elección. Clorambucil + G tiene menor eficacia en este grupo.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const furtherLinesFlowchartES: FlowNode[] = [
  {
    id: "rl-start",
    type: "decision",
    label: "¿Recaída sintomática? (criterios restrictivos)",
    detail:
      "La recaída asintomática no requiere tratamiento inmediato. La indicación de retratamiento sigue criterios similares a la primera línea (iwCLL/BGCLL), con atención al intervalo libre de progresión y las terapias previas utilizadas.",
    children: [
      {
        condition: "No — recaída asintomática",
        nodes: [
          {
            id: "rl-observation",
            type: "observation",
            label: "Observación (Watch & Wait)",
            detail:
              "Monitorizar regularmente. Reevaluar indicación de tratamiento cada 3 meses o ante progresión de síntomas.",
          },
        ],
      },
      {
        condition: "Sí — recaída sintomática",
        nodes: [
          {
            id: "rl-fitness",
            type: "decision",
            label: "¿Paciente Go-go/Fit?",
            detail:
              "Reevaluación de aptitud física en el momento de la recaída. Considerar toxicidades de líneas previas e intervalo de remisión (corto <24 meses = alto riesgo).",
            children: [
              {
                condition: "Sí — Go-go/Fit",
                nodes: [
                  {
                    id: "rl-fit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximab · Ibrutinib/Acalabrutinib/Zanubrutinib · Pirtobrutinib (tras fracaso BTKi + BCL-2i) · Considerar trasplante alogénico o CAR-T",
                    detail:
                      "Venetoclax + rituximab (24 ciclos) es una opción si no hubo exposición previa a venetoclax. Los BTKi de nueva generación (acalabrutinib, zanubrutinib) tienen mejor perfil de seguridad cardiovascular. Pirtobrutinib (BTKi no covalente) tras fracaso de BTKi covalente y BCL-2i. El trasplante alogénico y CAR-T son opciones en pacientes aptos con enfermedad de alto riesgo.",
                  },
                ],
              },
              {
                condition: "No — Slow-go/Unfit",
                nodes: [
                  {
                    id: "rl-unfit-treatment",
                    type: "result",
                    label:
                      "Venetoclax + Rituximab · Ibrutinib/Acalabrutinib/Zanubrutinib · Pirtobrutinib (tras fracaso BTKi + BCL-2i)",
                    detail:
                      "Mismas opciones principales, con BTKi y venetoclax + rituximab ajustados a la tolerabilidad. Pirtobrutinib indicado tras exposición y fracaso a BTKi covalente y venetoclax. El trasplante alogénico generalmente no es aplicable.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

// ─── Legacy exports (Portuguese, for backward compatibility) ──────────────────
export const firstLineFlowchart = firstLineFlowchartPT;
export const furtherLinesFlowchart = furtherLinesFlowchartPT;
