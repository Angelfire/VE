// Copy buttons rendered by src/lib/codeWindow.ts.
// The buttons ship hidden so they never show up without JavaScript; they are
// revealed on every page load, including <ClientRouter /> navigations.
const RESET_DELAY = 1500
const LABEL = "Copy"

const resetTimers = new WeakMap<HTMLButtonElement, number>()

function revealCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy-code]").forEach(button => {
    button.hidden = false
  })
}

function setStatus(button: HTMLButtonElement, label: string, message: string, copied: boolean) {
  button.textContent = label
  button.toggleAttribute("data-copied", copied)

  // Screen readers don't reliably announce a button's text change, so the
  // message also goes to the polite live region next to the button.
  const status = button.parentElement?.querySelector<HTMLElement>("[data-copy-status]")
  if (status) status.textContent = message
}

async function handleClick(event: MouseEvent) {
  const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>(
    "[data-copy-code]"
  )
  if (!button) return

  const code = button.closest(".code-window")?.querySelector<HTMLElement>("pre code")
  if (!code) return

  try {
    await navigator.clipboard.writeText(code.innerText)
    setStatus(button, "Copied!", "Code copied to clipboard", true)
  } catch {
    setStatus(button, "Error", "Could not copy the code", false)
  }

  // Restart the countdown on repeated clicks instead of stacking timers.
  window.clearTimeout(resetTimers.get(button))
  resetTimers.set(
    button,
    window.setTimeout(() => setStatus(button, LABEL, "", false), RESET_DELAY)
  )
}

// Module scripts run once, so these listeners are registered a single time.
document.addEventListener("click", handleClick)
document.addEventListener("astro:page-load", revealCopyButtons)
