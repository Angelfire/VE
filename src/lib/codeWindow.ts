// Shiki transformer that wraps each code block in a "window" frame:
// traffic-light dots, the language label and a copy button.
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

const dot = (color: "red" | "yellow" | "green") =>
  el("span", { className: ["code-window__dot", `code-window__dot--${color}`] })

export const codeWindow: ShikiTransformer = {
  name: "code-window",
  root(root) {
    const header = el("div", { className: ["code-window__header"] }, [
      el("div", { className: ["code-window__dots"], ariaHidden: "true" }, [
        dot("red"),
        dot("yellow"),
        dot("green"),
      ]),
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
