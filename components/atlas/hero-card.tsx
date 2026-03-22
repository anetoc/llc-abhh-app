import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/logo";

export async function HeroCard() {
  const t = await getTranslations("app");

  return (
    <div className="mx-4 mt-2 rounded-[20px] bg-gradient-to-br from-abhh-burgundy to-[#5a0e11] p-5 text-white relative overflow-hidden">
      {/* Decorative background rings */}
      <div className="absolute -top-10 -right-10 w-36 h-36 border-2 border-white/10 rounded-full" />
      <div className="absolute -bottom-5 right-5 w-20 h-20 border border-white/5 rounded-full" />

      {/* Logo watermark — top-right, above decorative rings */}
      <div className="absolute top-4 right-4 opacity-20">
        <Logo size={44} variant="light" />
      </div>

      <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[9px] font-bold tracking-widest uppercase mb-3 relative">
        {t("edition")}
      </span>
      <h1 className="text-lg font-extrabold leading-tight relative">{t("title")}</h1>
      <p className="text-[10px] opacity-60 mt-1 relative">{t("subtitle")}</p>
      <p className="text-[8px] opacity-40 mt-3 relative font-medium">{t("publisher")}</p>
    </div>
  );
}
