// Shiki transformer that wraps each code block in a "window" frame:
// traffic-light dots, the language label and a copy button.
// The copy behaviour lives in src/scripts/copyCode.ts.

const LANGUAGE_LABELS = {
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

const getLabel = lang => LANGUAGE_LABELS[lang] ?? lang ?? "Text"

const dot = color => ({
  type: "element",
  tagName: "span",
  properties: { className: ["code-window__dot", `code-window__dot--${color}`] },
  children: [],
})

/** @type {import("shiki").ShikiTransformer} */
export const codeWindow = {
  name: "code-window",
  root(root) {
    const label = getLabel(this.options.lang)

    const header = {
      type: "element",
      tagName: "div",
      properties: { className: ["code-window__header"] },
      children: [
        {
          type: "element",
          tagName: "div",
          properties: { className: ["code-window__dots"], ariaHidden: "true" },
          children: [dot("red"), dot("yellow"), dot("green")],
        },
        {
          type: "element",
          tagName: "span",
          properties: { className: ["code-window__lang"] },
          children: [{ type: "text", value: label }],
        },
        {
          type: "element",
          tagName: "button",
          properties: {
            type: "button",
            className: ["code-window__copy"],
            dataCopyCode: "",
            ariaLabel: "Copy code",
          },
          children: [{ type: "text", value: "Copy" }],
        },
      ],
    }

    root.children = [
      {
        type: "element",
        tagName: "div",
        properties: { className: ["code-window"] },
        children: [header, ...root.children],
      },
    ]
  },
}
