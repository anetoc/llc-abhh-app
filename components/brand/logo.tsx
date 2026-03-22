type LogoProps = {
  size?: number;
  className?: string;
  variant?: "default" | "light" | "mono";
};

/**
 * LLC — Leucemia Linfocítica Crônica — brand logo.
 *
 * Design language: a stylised lymphocyte cross-section.
 *   • Outer ring   — the cell membrane, drawn as a thick-stroked circle
 *   • Inner nucleus — an eccentric, slightly off-centre filled circle that
 *                     echoes the hallmark large nucleus of the CLL lymphocyte
 *   • Subtle dot    — the nucleolus, a fine detail that rewards close inspection
 *   • "LLC" text    — set in tight, wide-tracked caps below the cell glyph,
 *                     anchored inside the viewBox so the mark is self-contained
 *
 * The glyph occupies the top 75 % of the viewBox; the logotype the bottom 25 %.
 * This keeps the mark legible as a favicon (16 × 16) and as a full app icon.
 */
export function Logo({ size = 40, className, variant = "default" }: LogoProps) {
  // Resolve the primary fill/stroke colour from variant
  const primary =
    variant === "light"
      ? "#ffffff"
      : variant === "mono"
        ? "#1a1a1a"
        : "#811519"; // abhh-burgundy

  const textOpacity = variant === "light" ? "0.85" : "0.9";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LLC — Leucemia Linfocítica Crônica"
      role="img"
      className={className}
    >
      {/* ── Outer cell membrane ───────────────────────────────────────────── */}
      <circle
        cx="20"
        cy="17"
        r="13.5"
        stroke={primary}
        strokeWidth="1.6"
        fill="none"
        opacity="0.18"
      />
      <circle
        cx="20"
        cy="17"
        r="13.5"
        stroke={primary}
        strokeWidth="1.6"
        fill="none"
        strokeDasharray="1.4 2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Solid ring on top of the dashed layer for a crisp outer edge */}
      <circle
        cx="20"
        cy="17"
        r="13.5"
        stroke={primary}
        strokeWidth="1.6"
        fill={variant === "light" ? "rgba(255,255,255,0.06)" : "rgba(129,21,25,0.04)"}
        strokeDasharray="none"
        opacity="0"
      />

      {/* ── Cytoplasm fill (subtle) ────────────────────────────────────────── */}
      <circle
        cx="20"
        cy="17"
        r="12.7"
        fill={primary}
        opacity="0.06"
      />

      {/* ── Nucleus — large, eccentric, characteristic of CLL ─────────────── */}
      <circle
        cx="19.2"
        cy="16.4"
        r="8.6"
        fill={primary}
        opacity="0.82"
      />

      {/* ── Nuclear inner highlight — gives depth, avoids flat fill ──────── */}
      <circle
        cx="17.4"
        cy="14.2"
        r="4.2"
        fill="white"
        opacity="0.08"
      />

      {/* ── Nucleolus — small eccentric dot ───────────────────────────────── */}
      <circle
        cx="17.8"
        cy="15.0"
        r="1.5"
        fill="white"
        opacity="0.22"
      />

      {/* ── "LLC" logotype ────────────────────────────────────────────────── */}
      <text
        x="20"
        y="36.5"
        textAnchor="middle"
        fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="700"
        fontSize="6.8"
        letterSpacing="2.4"
        fill={primary}
        opacity={textOpacity}
      >
        LLC
      </text>
    </svg>
  );
}
