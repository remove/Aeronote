// A lazy iframe can miss Quartz's themechange while loading. Check once on
// Giscus's first resize message, when the widget can receive setConfig.
const initialized = new WeakSet<HTMLIFrameElement>()
window.addEventListener("message", ({ origin, source, data }) => {
  if (origin !== "https://giscus.app" || !data?.giscus?.resizeHeight) return

  const container = document.querySelector<HTMLElement>(".giscus")
  if (!container) return
  const frame = container.querySelector<HTMLIFrameElement>("iframe.giscus-frame")
  if (!frame?.contentWindow || source !== frame.contentWindow || initialized.has(frame)) return
  initialized.add(frame)

  const dark = document.documentElement.getAttribute("saved-theme") === "dark"
  const name = dark ? container.dataset.darkTheme : container.dataset.lightTheme
  const theme = `${container.dataset.themeUrl}/${name}.css`
  if (new URL(frame.src).searchParams.get("theme") !== theme) {
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme } } }, origin)
  }
})
