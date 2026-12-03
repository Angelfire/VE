// Delegated click handler for the copy buttons rendered by src/lib/codeWindow.mjs.
// Registered once; works across <ClientRouter /> navigations.
const RESET_DELAY = 1500

document.addEventListener("click", async event => {
  const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>(
    "[data-copy-code]"
  )
  if (!button) return

  const code = button.closest(".code-window")?.querySelector("pre code") as HTMLElement | null
  if (!code) return

  try {
    await navigator.clipboard.writeText(code.innerText)
    button.textContent = "Copied!"
    button.dataset.copied = "true"
  } catch {
    button.textContent = "Error"
  }

  window.setTimeout(() => {
    button.textContent = "Copy"
    delete button.dataset.copied
  }, RESET_DELAY)
})
