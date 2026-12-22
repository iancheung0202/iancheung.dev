import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

// Story pages of iancheung.dev. Notes live in Nextcloud (Story folder); a note is published
// only when its front matter says `publish: true`.
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Story",
    pageTitleSuffix: " - Ian Cheung",
    enableSPA: false,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: process.env.STORY_BASE_URL ?? "iancheung.dev/story",
    ignorePatterns: [".obsidian", ".trash", "**/.DS_Store", "**/*.part", "templates"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: { name: "Poppins", weights: [400, 500, 600, 700] },
        body: "Open Sans",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#f6f5f0",
          lightgray: "#dee2e4",
          gray: "#8a8a8a",
          darkgray: "#282727",
          dark: "#000000",
          secondary: "#043a74",
          tertiary: "#2f7fd6",
          highlight: "rgba(4, 58, 116, 0.08)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#000000",
          lightgray: "#19372a",
          gray: "#7d8a83",
          darkgray: "#dfdfdf",
          dark: "#f6f5f0",
          secondary: "#59c58b",
          tertiary: "#8fe0b4",
          highlight: "rgba(89, 197, 139, 0.12)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({ priority: ["frontmatter", "filesystem"] }),
      Plugin.SyntaxHighlighting({
        theme: { light: "github-light", dark: "github-dark" },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.ExplicitPublish()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({ enableSiteMap: true, enableRSS: true }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
