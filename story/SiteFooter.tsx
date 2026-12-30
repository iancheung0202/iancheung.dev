// The footer line from iancheung.dev (templates/partials/footer.html); the links and version come from /api/build.
// @ts-ignore
import script from "./scripts/sitefooter.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SiteFooter: QuartzComponent = () => (
  <footer class="ic-foot">
    <span class="ic-foot-photo"></span>
    <nav aria-label="More">
      <a href="/colophon/">colophon</a>
    </nav>
  </footer>
)
SiteFooter.afterDOMLoaded = script

export default (() => SiteFooter) satisfies QuartzComponentConstructor
