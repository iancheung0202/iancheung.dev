// The iancheung.dev header (name, the three toggles, nav), so story pages read as part of the site.
// @ts-ignore
import initScript from "./scripts/siteheader-init.inline"
// @ts-ignore
import script from "./scripts/siteheader.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SiteHeader: QuartzComponent = () => (
  <div class="ic-header">
    <div class="ic-photo"></div>
    <div class="ic-bar">
      <div class="ic-name">
        <a class="ic-brand" href="/">
          Ian Cheung
        </a>
        <span class="ic-tools">
          <button
            type="button"
            id="ic-code"
            data-tip="Toggle Nerd Mode"
            aria-label="Toggle Nerd Mode"
          >
            <svg
              class="ic-icon "
              aria-hidden="true"
              viewBox="0 0 256 256"
              fill="currentColor"
              width="1em"
              height="1em"
            >
              <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z" />
            </svg>
          </button>
          <button
            type="button"
            id="ic-play"
            data-tip="Toggle Music &amp; Confetti"
            aria-label="Toggle Music and Confetti"
          >
            <svg
              class="ic-icon "
              aria-hidden="true"
              viewBox="0 0 256 256"
              fill="currentColor"
              width="1em"
              height="1em"
            >
              <path d="M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z" />
            </svg>
          </button>
          <button
            type="button"
            id="ic-theme"
            data-tip="Enable Dark Mode"
            aria-label="Toggle dark mode"
          >
            <svg
              class="ic-icon ic-when-light"
              aria-hidden="true"
              viewBox="0 0 256 256"
              fill="currentColor"
              width="1em"
              height="1em"
            >
              <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
            </svg>
            <svg
              class="ic-icon ic-when-dark"
              aria-hidden="true"
              viewBox="0 0 256 256"
              fill="currentColor"
              width="1em"
              height="1em"
            >
              <path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z" />
            </svg>
          </button>
        </span>
      </div>
      <nav class="ic-nav">
        <ul>
          <li>
            <a href="/" data-light="C4" data-dark="Bb3">
              home
            </a>
          </li>
          <li class="ic-div" aria-hidden="true">
            /
          </li>
          <li>
            <a href="/story/" class="active" data-light="D4" data-dark="C4">
              story
            </a>
          </li>
          <li class="ic-div" aria-hidden="true">
            /
          </li>
          <li>
            <a href="/wall/" data-light="E4" data-dark="D4">
              wall
            </a>
          </li>
          <li class="ic-div" aria-hidden="true">
            /
          </li>
          <li>
            <a href="https://cloud.iancheung.dev/s/class" data-light="F#4" data-dark="E4">
              class
            </a>
          </li>
          <li class="ic-div" aria-hidden="true">
            /
          </li>
          <li>
            <a href="/resume.pdf" data-light="G#4" data-dark="F#4" target="_blank" rel="noopener">
              resume
            </a>
          </li>
        </ul>
        <button type="button" class="ic-burger" aria-label="Menu" aria-expanded="false">
          <svg
            class="ic-icon ic-when-closed"
            aria-hidden="true"
            viewBox="0 0 256 256"
            fill="currentColor"
            width="1em"
            height="1em"
          >
            <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
          </svg>
          <svg
            class="ic-icon ic-when-open"
            aria-hidden="true"
            viewBox="0 0 256 256"
            fill="currentColor"
            width="1em"
            height="1em"
          >
            <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
          </svg>
        </button>
      </nav>
    </div>
  </div>
)

SiteHeader.beforeDOMLoaded = initScript
SiteHeader.afterDOMLoaded = script

export default (() => SiteHeader) satisfies QuartzComponentConstructor
