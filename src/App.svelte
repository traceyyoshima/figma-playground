<script lang="ts">
  /* App shell = the outermost Figma frame: Sidebar + (Topbar + View).
   * Nav is stateful so you can see the active-variant styling change, but every
   * screen here renders the same DashboardView — the point of this playground is
   * the *system*, not the number of screens. */
  import Sidebar from "./lib/layout/Sidebar.svelte";
  import Topbar from "./lib/layout/Topbar.svelte";
  import DashboardView from "./lib/views/DashboardView.svelte";

  const nav = [
    { id: "overview", label: "Overview", icon: "M3 12l9-9 9 9M5 10v10h14V10" },
    { id: "projects", label: "Projects", icon: "M3 7h18M3 12h18M3 17h18" },
    { id: "tokens",   label: "Tokens",   icon: "M12 2l9 5v10l-9 5-9-5V7z" },
    { id: "team",     label: "Team",     icon: "M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6" },
  ];

  let active = $state("overview");
  const title = $derived(nav.find((n) => n.id === active)?.label ?? "Overview");
</script>

<div class="app">
  <Sidebar items={nav} {active} onselect={(id) => (active = id)} />
  <div class="main">
    <Topbar {title} user="Tracey Yoshima" />
    <main class="scroll">
      <DashboardView />
    </main>
  </div>
</div>

<style>
  .app {
    display: grid;
    grid-template-columns: auto 1fr;
    height: 100vh;
    background: var(--bg-canvas);
  }
  .main {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .scroll {
    flex: 1;
    overflow-y: auto;
  }
</style>
