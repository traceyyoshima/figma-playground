<script lang="ts">
  /* Figma component:  Stat  (a KPI tile)
   * Props           :  label, value, delta (signed %), trend
   * `trend` drives a success/danger tone via the shared tone vocabulary. */
  import { toneTokens } from "../tokens/variants";

  interface Props {
    label: string;
    value: string;
    delta?: string;
    trend?: "up" | "down";
  }

  let { label, value, delta, trend }: Props = $props();

  const tone = $derived(trend === "down" ? toneTokens.danger : toneTokens.success);
</script>

<div class="stat">
  <span class="label">{label}</span>
  <span class="value">{value}</span>
  {#if delta}
    <span class="delta" style="--fg:{tone.fg}; --bg:{tone.bg}">
      {trend === "down" ? "▼" : "▲"} {delta}
    </span>
  {/if}
</div>

<style>
  .stat {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .label {
    font-size: var(--text-sm);
    color: var(--text-secondary);
  }
  .value {
    font-size: var(--text-2xl);
    font-weight: var(--weight-bold);
    color: var(--text-primary);
    line-height: var(--leading-tight);
  }
  .delta {
    align-self: flex-start;
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);
    background: var(--bg);
    color: var(--fg);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
  }
</style>
