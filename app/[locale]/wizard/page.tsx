import { setRequestLocale } from "next-intl/server";
import { TreatmentWizard } from "@/components/clinical/treatment-wizard";

export default async function WizardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <TreatmentWizard />;
}
