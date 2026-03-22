export type ChapterMeta = {
  number: string;
  colorKey: string;
  route: string;
};

export const chapters: ChapterMeta[] = [
  { number: "01", colorKey: "diagnosis", route: "diagnostico" },
  { number: "02", colorKey: "prognosis", route: "prognostico" },
  { number: "03", colorKey: "treatment", route: "tratamento" },
  { number: "04", colorKey: "doses", route: "doses" },
  { number: "05", colorKey: "bgcll", route: "criterios-bgcll" },
];
