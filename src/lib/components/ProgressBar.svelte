<script lang="ts">
  /* Figma component:  ProgressBar
   * Props           :  value (0-100), tone
   * The track/fill split maps directly to a two-layer Figma frame. */
  import { toneTokens, type Tone } from "../tokens/variants";

  interface Props {
    value: number;
    tone?: Tone;
  }

  let { value, tone = "brand" }: Props = $props();

  const pct = $derived(Math.max(0, Math.min(100, value)));
  const fg = $derived(toneTokens[tone].fg);
</script>

<div class="track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
  <div class="fill" style="width:{pct}%; background:{fg}"></div>
</div>

<style>
  .track {
    width: 100%;
    height: 8px;
    background: var(--bg-muted);
    border-radius: var(--radius-full);
    overflow: hidden;
  }
  .fill {
    height: 100%;
    border-radius: var(--radius-full);
    transition: width var(--duration-fast) var(--ease-standard);
  }
</style>
