import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const config = await loadQuartzConfig()

// The LaTeX plugin hardcodes jsDelivr for KaTeX. Keep its math renderer and
// supply the matching stylesheet, fonts and copy helper from this site.
const latex = config.plugins.transformers.find((plugin) => plugin.name === "Latex")
const latexResources = latex?.externalResources
if (latex && latexResources) {
  latex.externalResources = (ctx) => {
    const resources = latexResources(ctx)
    if (!resources?.js?.some((js) => js.contentType === "external" && js.src.includes("/katex@"))) {
      return resources
    }
    const base = "/static/vendor/katex-0.16.11"
    return {
      css: [{ content: `${base}/katex.min.css`, spaPreserve: true }],
      js: [
        {
          src: `${base}/copy-tex.min.js`,
          contentType: "external",
          loadTime: "afterDOMReady",
          spaPreserve: true,
        },
      ],
    }
  }
}

export default config
export const layout = await loadQuartzLayout()
