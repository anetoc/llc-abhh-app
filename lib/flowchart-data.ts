export type FlowNode = {
  id: string;
  type: "decision" | "action" | "result" | "observation";
  label: string;
  detail?: string;
  children?: { condition: string; nodes: FlowNode[] }[];
};

export const firstLineFlowchart: FlowNode[] = [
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

export const furtherLinesFlowchart: FlowNode[] = [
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
