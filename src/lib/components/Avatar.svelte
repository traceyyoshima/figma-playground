<script lang="ts">
  /* Figma component:  Avatar
   * Variant prop    :  size (sm|md|lg)
   * Renders initials over a deterministic brand tint. */
  import type { AvatarSize } from "../tokens/variants";

  interface Props {
    name: string;
    size?: AvatarSize;
  }

  let { name, size = "md" }: Props = $props();

  const initials = $derived(
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase(),
  );
</script>

<span class="avatar {size}" title={name} aria-label={name}>{initials}</span>

<style>
  .avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-full);
    background: var(--accent-subtle);
    color: var(--accent-text);
    font-family: var(--font-sans);
    font-weight: var(--weight-semibold);
    line-height: 1;
    user-select: none;
    flex: none;
  }
  .sm { width: 24px; height: 24px; font-size: var(--text-xs); }
  .md { width: 32px; height: 32px; font-size: var(--text-sm); }
  .lg { width: 44px; height: 44px; font-size: var(--text-md); }
</style>
