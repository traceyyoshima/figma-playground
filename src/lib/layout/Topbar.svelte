<script lang="ts">
  /* Figma component:  Topbar
   * Title on the left, actions on the right. */
  import Button from "../components/Button.svelte";
  import Avatar from "../components/Avatar.svelte";
  import { theme } from "../theme.svelte";

  interface Props {
    title: string;
    user: string;
  }

  let { title, user }: Props = $props();
</script>

<header class="topbar">
  <h1>{title}</h1>
  <div class="actions">
    <Button variant="ghost" size="sm" onclick={() => theme.toggle()}>
      {theme.current === "light" ? "🌙 Dark" : "☀️ Light"}
    </Button>
    <Button variant="primary" size="sm">New report</Button>
    <Avatar name={user} size="md" />
  </div>
</header>

<style>
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding: var(--space-4) var(--space-6);
    background: var(--bg-surface);
    border-bottom: 1px solid var(--border-subtle);
  }
  h1 {
    font-size: var(--text-xl);
    font-weight: var(--weight-bold);
    color: var(--text-primary);
  }
  .actions {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }
</style>
