<script lang="ts">
  /* Figma component:  Sidebar  (navigation rail)
   * A list of NavItem instances; the active one is a boolean variant. */
  interface NavItem {
    id: string;
    label: string;
    icon: string; // single-path SVG "d" attribute
  }

  interface Props {
    items: NavItem[];
    active: string;
    onselect?: (id: string) => void;
  }

  let { items, active, onselect }: Props = $props();
</script>

<nav class="sidebar">
  <div class="brand">
    <span class="mark">◆</span>
    <span class="wordmark">Playground</span>
  </div>
  <ul>
    {#each items as item (item.id)}
      <li>
        <button
          class="nav-item"
          class:active={item.id === active}
          onclick={() => onselect?.(item.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.icon} /></svg>
          <span>{item.label}</span>
        </button>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    width: 232px;
    padding: var(--space-5) var(--space-4);
    background: var(--bg-surface);
    border-right: 1px solid var(--border-subtle);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: 0 var(--space-2);
    font-weight: var(--weight-bold);
    color: var(--text-primary);
  }
  .mark { color: var(--accent); font-size: var(--text-lg); }
  ul { list-style: none; display: flex; flex-direction: column; gap: var(--space-1); }
  .nav-item {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    width: 100%;
    padding: var(--space-3);
    border: none;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    font-family: var(--font-sans);
    font-size: var(--text-md);
    font-weight: var(--weight-medium);
    cursor: pointer;
    transition: background var(--duration-fast) var(--ease-standard);
  }
  .nav-item:hover { background: var(--bg-muted); }
  .nav-item.active {
    background: var(--accent-subtle);
    color: var(--accent-text);
    font-weight: var(--weight-semibold);
  }
  .nav-item svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
</style>
