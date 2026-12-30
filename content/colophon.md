+++
title = "colophon"
description = "A colophon is the note at the back of a book about how it was made. This is that, for this site."
template = "colophon.html"
+++

You probably did not come here for this page, but if you have ever wondered what a certain font is called or why the nav makes noise, this is where I keep the answers. Anything on this page that could change is looked up when you open it, so it should not go out of date *(famous last words)*.

## Fonts

I use **<span data-live="fonts">a few too many</span> fonts** *(<span data-live="fonts-all">one more</span> if you count the monospace one)*, which is more than anyone would recommend. In my defense, each of them only shows up in one kind of place.

{% specimen(token="display", name="Poppins", role="My name, the nav and headings") %}Ian Cheung<br>growing up in hong kong{% end %}
{% specimen(token="section", name="Crowd Pleaser", role="The big title at the top of each page") %}my notes{% end %}
{% specimen(token="body", name="Open Sans", role="Paragraphs, lists and buttons", class="small") %}I was born and raised in Hong Kong. I was relatively surprised by how little people know about the history of and way of life in Hong Kong.{% end %}
{% specimen(token="tree", name="Atkinson Hyperlegible Next", role="The list of pages beside my story", class="tree") %}Origins<br>Growing up in Hong Kong<br>Contact me{% end %}
{% specimen(token="hand", name="Caveat", role="The handwriting on the wall") %}hi ian, nice wall{% end %}
{% specimen(token="stamp", name="Doto", role="The timer on my activity card and the code for the wall") %}<span data-live="clock">00:00:00</span>{% end %}
{% specimen(token="mono", name="Monospace", role="Code, and every paragraph when nerd mode is on", class="small") %}zola build && python3 main.py{% end %}

Poppins, Open Sans, Caveat and Doto are loaded from Google Fonts. The other two are hosted here. The monospace one is whatever your own device uses.

## Colours

**Light mode** is navy on off-white and **dark mode** is green on black. I did not want a second accent colour, so links, labels and anything selected all share the one. The only exception is light mode's header, where the navy disappears against the photo and a brighter blue takes over.

{{ swatches(tokens="accent, accent-bright, accent-fill, on-accent, paper, surface, ink, ink-muted, ink-faint, line") }}

The values above are read from the page you are looking at right now, so they change when you switch modes. Go ahead and try.

## The buttons

There are <span data-live="buttons">a few</span> of them next to my name on every page, and whatever you pick follows you around the site (including my class notes, which live on a different address).

- **Nerd mode** turns every paragraph into monospace. That is all it does, and I still leave it on most of the time.
- **Music** plays a track and throws confetti. Right now the track is <span data-live="track">one of mine</span>. In December it turns into Jingle Bells.
- **Dark mode** is dark mode.

## The nav makes noise

Click anywhere on a page once *(browsers do not let a website make sound before that)*, then move your mouse across the nav links. From left to right they play a **C whole-tone scale** in light mode and a **B-flat whole-tone scale** in dark mode, one note per link. You are in <span data-live="mode">light</span> mode, so that is <span data-live="scale">the first of those</span>. Switching modes plays three notes too. The sounds are made by [Tone.js](https://tonejs.github.io/).

## Photos and icons

The photo behind the header is one of <span data-live="photos">a few dozen</span> that I took, mostly around the Bay Area and Hong Kong. A different one is picked every time you arrive, and its name sits at the bottom right of the page<span data-live-show="photo" hidden> *(this time you got <span data-live="photo"></span>)*</span>.

The icons are [Phosphor](https://phosphoricons.com/). The emojis are just emojis.

## The wall

Every note on the [wall](/wall/) is drawn by someone I know, using [js-draw](https://github.com/personalizedrefrigerator/js-draw). To leave one you need a <span data-live="code-digits">short</span>-digit code from me, which changes every <span data-live="code-every">so often</span> and only works once. It is not exactly high security, it just means you have to talk to me first.

## The bottom of the page

The small line at the bottom is the same on every page. The words in bold open up when you click them: <span data-live="foot-groups">a few of them</span>. The rest are ordinary links.

- **archives** has the <span data-live="archives">few</span> versions of this site that came before this one, starting from the one I made in 2021. I fixed what I could in them, but some of what they link to no longer exists, and those links are switched off.
- **tools** and **server** are the things I host for myself. Most of them will ask you to log in *(sorry)*.

Right after the links is the version, which right now reads <span data-live="version">v-something</span>. I do not pick the number: it is the number of archived versions plus one, followed by the commit the site was built from and its date.

## How it runs

Most pages are plain [markdown](https://www.markdownguide.org/) files, turned into HTML by [Zola](https://www.getzola.org/) {{ zola_version() }}. My class notes and my story are a little different: I write those in my own [Nextcloud](https://nextcloud.com/), and the class notes are shared straight from there, while the story is built by [Quartz](https://quartz.jzhao.xyz/).

A small [Flask](https://flask.palletsprojects.com/) <span data-live="flask"></span> server on Python <span data-live="python">3</span> takes care of the parts that need one: the wall and its codes, the card on the home page that shows what I am up to on Discord, and the message box under it *(which signs you in with Discord, so I know who is talking)*.

All of it runs in Docker on a single VPS that I rent. The code is on [GitHub](https://github.com/iancheung0202/iancheung.dev) if you want to look. This copy of the site was last built on {{ built() }}.
