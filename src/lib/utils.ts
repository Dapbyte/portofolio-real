import type { MouseEvent } from "react";

export { cn } from "cn";

export function scrollToSection(id: string, e?: MouseEvent<HTMLElement>) {
  e?.preventDefault();
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  }
}
