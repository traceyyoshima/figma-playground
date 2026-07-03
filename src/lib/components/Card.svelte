<script lang="ts">
  /* Figma component:  Card  (a surface container / frame with auto-layout)
   * Slots           :  header, children (body), footer
   * Boolean prop    :  padded (turns the body padding on/off) */
  import type { Snippet } from "svelte";

  interface Props {
    header?: Snippet;
    footer?: Snippet;
    padded?: boolean;
    children: Snippet;
  }

  let { header, footer, padded = true, children }: Props = $props();
</script>

<section class="card">
  {#if header}
    <header class="card-header">{@render header()}</header>
  {/if}
  <div class="card-body" class:padded>
    {@render children()}
  </div>
  {#if footer}
    <footer class="card-footer">{@render footer()}</footer>
  {/if}
</section>

<style>
  .card {
    display: flex;
    flex-direction: column;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-4) var(--space-5);
    border-bottom: 1px solid var(--border-subtle);
    font-weight: var(--weight-semibold);
    color: var(--text-primary);
  }
  .card-body.padded { padding: var(--space-5); }
  .card-footer {
    padding: var(--space-4) var(--space-5);
    border-top: 1px solid var(--border-subtle);
  }
</style>
