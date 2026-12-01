import "./fonts.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";

const themeButton = document.querySelector<HTMLButtonElement>(
  "[data-theme-toggle]",
);
function isDark() {
  return (
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      matchMedia("(prefers-color-scheme: dark)").matches)
  );
}
function labelTheme() {
  themeButton?.setAttribute(
    "aria-label",
    `Switch to ${isDark() ? "light" : "dark"} theme`,
  );
}
themeButton?.addEventListener("click", () => {
  const theme = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("carbonpanel-theme", theme);
  } catch {
    /* Storage may be disabled. */
  }
  labelTheme();
});
labelTheme();
matchMedia("(prefers-color-scheme: dark)").addEventListener(
  "change",
  labelTheme,
);

document
  .querySelector<HTMLButtonElement>("[data-menu]")
  ?.addEventListener("click", (event) => {
    const button = event.currentTarget as HTMLButtonElement;
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    document.querySelector("#navigation")?.classList.toggle("is-open", open);
  });
document.addEventListener("keydown", (event) => {
  const menu = document.querySelector<HTMLButtonElement>("[data-menu]");
  if (
    event.key === "Escape" &&
    menu?.getAttribute("aria-expanded") === "true"
  ) {
    menu.setAttribute("aria-expanded", "false");
    document.querySelector("#navigation")?.classList.remove("is-open");
    menu.focus();
  }
});
document
  .querySelectorAll<HTMLButtonElement>("[data-copy]")
  .forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const code = button
        .closest(".command")
        ?.querySelector("code")?.textContent;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select to copy";
      }
      setTimeout(() => {
        button.textContent = "Copy";
      }, 2400);
    });
  });
const search = document.querySelector<HTMLInputElement>("[data-faq-search]");
if (search) {
  search.closest<HTMLElement>(".faq-search")!.hidden = false;
  search.addEventListener("input", () => {
    let count = 0;
    document
      .querySelectorAll<HTMLDetailsElement>(".faq-item")
      .forEach((item) => {
        const match =
          item.textContent
            ?.toLowerCase()
            .includes(search.value.trim().toLowerCase()) ?? false;
        item.hidden = !match;
        if (match) count++;
      });
    document.querySelector("[data-search-status]")!.textContent = count
      ? `${count} questions`
      : "No matching questions. Try “pairing”, “passkey”, or “F-Droid”.";
  });
}
