// Build-time patches to Quartz, so the story pages behave like the rest of iancheung.dev.
import fs from "fs"

function patch(file, before, after) {
  const src = fs.readFileSync(file, "utf8")
  if (!src.includes(before)) throw new Error(`${file} changed; update patches.mjs`)
  fs.writeFileSync(file, src.replace(before, after))
}

// Nextcloud writes a pasted image as ".attachments.<id>/<name>", relative to the note. Quartz
// would drop the leading dot, so these are left relative and only get the same file-name
// cleanup Quartz applies to assets.
patch(
  "quartz/plugins/transformers/links.ts",
  "if (!isAbsoluteUrl(node.properties.src)) {",
  `if (node.properties.src.startsWith(".attachments.")) {
                  node.properties.src = decodeURIComponent(node.properties.src)
                    .split("/")
                    .map((part) =>
                      encodeURIComponent(
                        part
                          .replace(/\\s/g, "-")
                          .replace(/&/g, "-and-")
                          .replace(/%/g, "-percent")
                          .replace(/\\?/g, "")
                          .replace(/#/g, ""),
                      ),
                    )
                    .join("/")
                } else if (!isAbsoluteUrl(node.properties.src)) {`,
)

// Tab titles in the site's form: "Ian Cheung - Story" on the front page, "Ian Cheung - <note>" elsewhere.
patch(
  "quartz/components/Head.tsx",
  "(fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix",
  `"Ian Cheung - " + (fileData.slug === "index" ? cfg.pageTitle : (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title))`,
)

// The site's favicon instead of Quartz's.
patch("quartz/components/Head.tsx", `joinSegments(baseDir, "static/icon.png")`, `"/img/favicon.png"`)

// Quartz restores the page list's last scroll position, or scrolls the whole page to bring the
// current note into view. Here the list keeps its position when the current note is visible in
// it, and otherwise scrolls (the list only) so that note sits in the middle.
patch(
  "quartz/components/scripts/explorer.inline.ts",
  `    const scrollTop = sessionStorage.getItem("explorerScrollTop")
    if (scrollTop) {
      explorerUl.scrollTop = parseInt(scrollTop)
    } else {
      // try to scroll to the active element if it exists
      const activeElement = explorerUl.querySelector(".active")
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth" })
      }
    }`,
  `    const scrollTop = sessionStorage.getItem("explorerScrollTop")
    if (scrollTop) explorerUl.scrollTop = parseInt(scrollTop)
    const showActive = () => {
      const activeElement = explorerUl.querySelector(".active")
      if (!activeElement) return
      const item = activeElement.getBoundingClientRect()
      const list = explorerUl.getBoundingClientRect()
      if (list.height === 0) return
      if (item.top < list.top || item.bottom > list.bottom - 50) {
        explorerUl.scrollTop += item.top - list.top - list.height / 2 + item.height / 2
      }
    }
    showActive()
    setTimeout(showActive, 300)`,
)

// A small pencil after the date and reading time opens the note in Nextcloud, for its owner.
patch(
  "quartz/components/ContentMeta.tsx",
  `      return (
        <p show-comma={options.showComma} class={classNames(displayClass, "content-meta")}>
          {segments}
        </p>`,
  `      const editUrl = fileData.frontmatter?.editUrl as string | undefined
      return (
        <p show-comma={options.showComma} class={classNames(displayClass, "content-meta")}>
          {segments}
          {editUrl && (
            <a class="ic-edit" href={editUrl} target="_blank" rel="noopener nofollow" aria-label="Edit this page" title="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </a>
          )}
        </p>`,
)

// The footer sits below the page grid, not inside it: the page list stays pinned for the whole
// height of the grid, so a footer inside it was drawn over the list at the end of a note.
patch(
  "quartz/components/renderPage.tsx",
  `            <Footer {...componentData} />
          </Body>`,
  `          </Body>
          <Footer {...componentData} />`,
)
