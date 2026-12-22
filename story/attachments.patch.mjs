// Build-time patch to Quartz's link transformer. Nextcloud writes a pasted image as
// ".attachments.<id>/<name>", relative to the note. Quartz would drop the leading dot, so
// these are left relative and only get the same file-name cleanup Quartz applies to assets.
import fs from "fs"
const file = "quartz/plugins/transformers/links.ts"
const before = "if (!isAbsoluteUrl(node.properties.src)) {"
const after = `if (node.properties.src.startsWith(".attachments.")) {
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
                } else if (!isAbsoluteUrl(node.properties.src)) {`
const src = fs.readFileSync(file, "utf8")
if (!src.includes(before)) throw new Error("links.ts changed; update attachments.patch.mjs")
fs.writeFileSync(file, src.replace(before, after))
