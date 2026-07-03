<script lang="ts">
  /* A composed VIEW — the code analogue of a Figma *frame* built entirely from
   * component instances. It owns data + layout; it invents no new styling, only
   * arranges design-system primitives on the token grid. */
  import Card from "../components/Card.svelte";
  import Stat from "../components/Stat.svelte";
  import Badge from "../components/Badge.svelte";
  import Avatar from "../components/Avatar.svelte";
  import Button from "../components/Button.svelte";
  import ProgressBar from "../components/ProgressBar.svelte";
  import type { Tone } from "../tokens/variants";

  const stats = [
    { label: "Active users", value: "8,204", delta: "12.4%", trend: "up" as const },
    { label: "Design tokens", value: "148", delta: "6 new", trend: "up" as const },
    { label: "Drift issues", value: "3", delta: "2.1%", trend: "down" as const },
    { label: "Coverage", value: "92%", delta: "4.0%", trend: "up" as const },
  ];

  const projects: { name: string; owner: string; status: string; tone: Tone; progress: number }[] = [
    { name: "Marketing site refresh", owner: "Ada Lovelace", status: "On track", tone: "success", progress: 78 },
    { name: "Mobile onboarding", owner: "Grace Hopper", status: "At risk", tone: "warning", progress: 41 },
    { name: "Design tokens v2", owner: "Alan Turing", status: "Blocked", tone: "danger", progress: 22 },
    { name: "Component audit", owner: "Katherine Johnson", status: "On track", tone: "success", progress: 63 },
  ];

  const activity = [
    { who: "Ada Lovelace", what: "published Button v3", when: "12m ago" },
    { who: "Alan Turing", what: "renamed color/brand → accent", when: "1h ago" },
    { who: "Grace Hopper", what: "added dark mode to Card", when: "3h ago" },
  ];
</script>

<div class="view">
  <section class="stat-grid">
    {#each stats as s (s.label)}
      <Card>
        <Stat label={s.label} value={s.value} delta={s.delta} trend={s.trend} />
      </Card>
    {/each}
  </section>

  <section class="two-col">
    <Card>
      {#snippet header()}
        <span>Projects</span>
        <Button variant="ghost" size="sm">View all</Button>
      {/snippet}
      <ul class="project-list">
        {#each projects as p (p.name)}
          <li class="project">
            <div class="project-main">
              <Avatar name={p.owner} size="sm" />
              <div class="project-meta">
                <span class="project-name">{p.name}</span>
                <span class="project-owner">{p.owner}</span>
              </div>
            </div>
            <div class="project-progress">
              <ProgressBar value={p.progress} tone={p.tone} />
            </div>
            <Badge tone={p.tone}>{p.status}</Badge>
          </li>
        {/each}
      </ul>
    </Card>

    <Card>
      {#snippet header()}
        <span>Recent activity</span>
      {/snippet}
      <ul class="activity">
        {#each activity as a (a.what)}
          <li>
            <Avatar name={a.who} size="sm" />
            <p>
              <strong>{a.who}</strong> {a.what}
              <span class="when">{a.when}</span>
            </p>
          </li>
        {/each}
      </ul>
      {#snippet footer()}
        <Button variant="secondary" size="sm">Open changelog</Button>
      {/snippet}
    </Card>
  </section>
</div>

<style>
  .view {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding: var(--space-6);
  }
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-4);
  }
  .two-col {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: var(--space-4);
    align-items: start;
  }

  .project-list, .activity { list-style: none; display: flex; flex-direction: column; }
  .project {
    display: grid;
    grid-template-columns: 1fr 140px auto;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) 0;
    border-bottom: 1px solid var(--border-subtle);
  }
  .project:last-child { border-bottom: none; }
  .project-main { display: flex; align-items: center; gap: var(--space-3); }
  .project-meta { display: flex; flex-direction: column; }
  .project-name { color: var(--text-primary); font-weight: var(--weight-medium); font-size: var(--text-md); }
  .project-owner { color: var(--text-secondary); font-size: var(--text-sm); }

  .activity li {
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
    padding: var(--space-3) 0;
    border-bottom: 1px solid var(--border-subtle);
  }
  .activity li:last-child { border-bottom: none; }
  .activity p { color: var(--text-primary); font-size: var(--text-md); line-height: var(--leading-normal); }
  .activity strong { font-weight: var(--weight-semibold); }
  .when { display: block; color: var(--text-secondary); font-size: var(--text-xs); }

  @media (max-width: 900px) {
    .stat-grid { grid-template-columns: repeat(2, 1fr); }
    .two-col { grid-template-columns: 1fr; }
  }
</style>
