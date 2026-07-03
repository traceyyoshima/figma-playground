/* Theme = the active semantic *mode* (light | dark).
 * Toggling this is the code equivalent of switching a Figma variable mode:
 * every semantic token re-resolves, no component has to know it happened. */

export type Theme = "light" | "dark";

class ThemeState {
  current = $state<Theme>("light");

  toggle() {
    this.current = this.current === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = this.current;
  }
}

export const theme = new ThemeState();
