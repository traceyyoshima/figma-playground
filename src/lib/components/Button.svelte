<script lang="ts">
  /* Figma component:  Button
   * Variant props  :  variant (primary|secondary|ghost), size (sm|md|lg)
   * Boolean props   :  disabled
   * Every visual value below is a semantic token — no hardcoded colours. */
  import type { Snippet } from "svelte";
  import type { ButtonVariant, ButtonSize } from "../tokens/variants";

  interface Props {
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    type?: "button" | "submit";
    onclick?: () => void;
    children: Snippet;
  }

  let {
    variant = "primary",
    size = "md",
    disabled = false,
    type = "button",
    onclick,
    children,
  }: Props = $props();
</script>

<button
  class="btn {variant} {size}"
  {type}
  {disabled}
  {onclick}
>
  {@render children()}
</button>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    font-family: var(--font-sans);
    font-weight: var(--weight-semibold);
    line-height: 1;
    cursor: pointer;
    white-space: nowrap;
    transition: background var(--duration-fast) var(--ease-standard),
                border-color var(--duration-fast) var(--ease-standard);
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* size variants */
  .sm { padding: var(--space-2) var(--space-3); font-size: var(--text-sm); }
  .md { padding: var(--space-3) var(--space-4); font-size: var(--text-md); }
  .lg { padding: var(--space-4) var(--space-5); font-size: var(--text-lg); }

  /* style variants */
  .primary {
    background: var(--accent);
    color: var(--text-on-accent);
  }
  .primary:not(:disabled):hover { background: var(--accent-hover); }

  .secondary {
    background: var(--bg-surface);
    color: var(--text-primary);
    border-color: var(--border-strong);
  }
  .secondary:not(:disabled):hover { background: var(--bg-muted); }

  .ghost {
    background: transparent;
    color: var(--accent-text);
  }
  .ghost:not(:disabled):hover { background: var(--accent-subtle); }
</style>
