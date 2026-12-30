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

// Quartz scrolls the current note into view in the page list, which also scrolled the whole
// page down past the top of the note.
patch(
  "quartz/components/scripts/explorer.inline.ts",
  `activeElement.scrollIntoView({ behavior: "smooth" })`,
  `explorerUl.scrollTop = Math.max(0, (activeElement as HTMLElement).offsetTop - explorerUl.clientHeight / 2)`,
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
