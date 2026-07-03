/* =============================================================================
 * VARIANT VOCABULARY
 *
 * These string-union types are the code mirror of a Figma component's
 * *variant properties*. When a component exposes `variant: ButtonVariant`, the
 * set of allowed values here is exactly the set of variants that should exist
 * on the matching Figma component.
 *
 * Keeping the vocabulary centralised (rather than inline per component) means
 * the design system has ONE list of, e.g., status colours — so Figma and code
 * cannot silently drift apart.
 * ========================================================================== */

export type Tone = "neutral" | "brand" | "success" | "warning" | "danger";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export type BadgeTone = Tone;

export type AvatarSize = "sm" | "md" | "lg";

/** Maps a semantic tone to its {fg, bg} token pair. Single lookup table so a
 *  new tone is added in exactly one place. */
export const toneTokens: Record<Tone, { fg: string; bg: string }> = {
  neutral: { fg: "var(--text-secondary)", bg: "var(--bg-muted)" },
  brand:   { fg: "var(--accent-text)",    bg: "var(--accent-subtle)" },
  success: { fg: "var(--status-success)", bg: "var(--status-success-bg)" },
  warning: { fg: "var(--status-warning)", bg: "var(--status-warning-bg)" },
  danger:  { fg: "var(--status-danger)",  bg: "var(--status-danger-bg)" },
};
