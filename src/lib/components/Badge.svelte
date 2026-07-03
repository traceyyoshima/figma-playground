<script lang="ts">
  /* Figma component:  Badge
   * Variant prop    :  tone (neutral|brand|success|warning|danger)
   * Colour comes from the shared `toneTokens` table, so a Figma tone variant
   * and its code counterpart always resolve to the same token pair. */
  import type { Snippet } from "svelte";
  import { toneTokens, type BadgeTone } from "../tokens/variants";

  interface Props {
    tone?: BadgeTone;
    children: Snippet;
  }

  let { tone = "neutral", children }: Props = $props();

  const t = $derived(toneTokens[tone]);
</script>

<span class="badge" style="--fg:{t.fg}; --bg:{t.bg}">
  {@render children()}
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);
    background: var(--bg);
    color: var(--fg);
    font-family: var(--font-sans);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    line-height: 1;
  }
</style>
