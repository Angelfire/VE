// Shiki transformer that wraps each code block in a "window" frame:
// the language label and a copy button.
// The copy behaviour lives in src/scripts/copyCode.ts.

import type { ShikiConfig } from "astro"

type ShikiTransformer = NonNullable<ShikiConfig["transformers"]>[number]
// hast types, taken from the transformer signature (no direct @types/hast dependency).
type Root = Parameters<NonNullable<ShikiTransformer["root"]>>[0]
type RootContent = Root["children"][number]
type Element = Extract<RootContent, { type: "element" }>
type ElementContent = Element["children"][number]

const el = (
  tagName: string,
  properties: Element["properties"],
  children: ElementContent[] = []
): Element => ({ type: "element", tagName, properties, children })

const text = (value: string): ElementContent => ({ type: "text", value })

const isElementContent = (node: RootContent): node is ElementContent => node.type !== "doctype"

const LANGUAGE_LABELS: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  zsh: "Zsh",
  console: "Console",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  md: "Markdown",
  markdown: "Markdown",
  plaintext: "Text",
  text: "Text",
  txt: "Text",
}

const getLabel = (lang: string | undefined) => (lang && LANGUAGE_LABELS[lang]) || lang || "Text"

export const codeWindow: ShikiTransformer = {
  name: "code-window",
  root(root) {
    const header = el("div", { className: ["code-window__header"] }, [
      el("span", { className: ["code-window__lang"] }, [text(getLabel(this.options.lang))]),
      el(
        "button",
        {
          type: "button",
          className: ["code-window__copy"],
          dataCopyCode: "",
          ariaLabel: "Copy code",
          // Revealed by src/scripts/copyCode.ts once the script is running.
          hidden: true,
        },
        [text("Copy")]
      ),
      el("span", { className: ["code-window__status"], ariaLive: "polite", dataCopyStatus: "" }),
    ])

    root.children = [
      el("div", { className: ["code-window"] }, [
        header,
        ...root.children.filter(isElementContent),
      ]),
    ]
  },
}

/*
  one-dark-pro paints a few tokens below 4.5:1 on its #282c34 background
  (comments are 3.7:1). Swap them for lighter shades of the same hue so code
  stays readable and passes WCAG AA.
*/
const READABLE_COLORS: Record<string, string> = {
  "#7f848e": "#9097a3", // comments
  "#5c6370": "#9097a3",
  "#636b78": "#9097a3",
  "#495162": "#9097a3",
  "#e06c75": "#e67a82", // variables, tags
  "#528bff": "#6b9bff",
  "#f44747": "#ff6e6e",
  "#be5046": "#e67e75",
  "#c24038": "#e67e75",
}

const COLOR_PATTERN = new RegExp(Object.keys(READABLE_COLORS).join("|"), "gi")

export const readableColors: ShikiTransformer = {
  name: "readable-colors",
  span(node) {
    const { style } = node.properties
    if (typeof style === "string") {
      node.properties.style = style.replace(
        COLOR_PATTERN,
        color => READABLE_COLORS[color.toLowerCase()] ?? color
      )
    }
  },
}
