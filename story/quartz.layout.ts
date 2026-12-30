import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.SiteHeader()],
  afterBody: [],
  footer: Component.SiteFooter(),
}

const left = [
  Component.SectionHeading(),
  Component.Search(),
  // folders start closed (the one holding the current page opens), a click on a folder's name or arrow
  // opens or closes it, and the folders a visitor opened stay open as they move between pages
  Component.Explorer({
    title: "Pages",
    folderDefaultState: "collapsed",
    folderClickBehavior: "collapse",
    useSavedState: true,
  }),
  Component.DesktopOnly(Component.TableOfContents()),
]

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left,
  right: [Component.Backlinks()],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left,
  right: [],
}
