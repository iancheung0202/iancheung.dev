// "STORY / ABOUT ME" block above the page list, as on the site.
import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SectionHeading: QuartzComponent = () => (
  <div class="ic-section">
    <p class="ic-section-label">story</p>
    <h2 class="ic-section-heading">about me</h2>
    <p class="ic-section-blurb">A small collection of pages about how I got here.</p>
  </div>
)

export default (() => SectionHeading) satisfies QuartzComponentConstructor
