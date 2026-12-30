+++
title = "colophon"
description = "A colophon is usually the note at the back of a book about how it was made."
template = "colophon.html"
+++

I only learned about this word recently, so I don't blame you if you didn't know what 'colophon' means beforehand. This page is where I keep all the answers about my website. Some information are displayed dynamically, depending on the state of the website, so it should not go out of date *(famous last words)*.

## Fonts

I use **<span data-live="fonts">a few too many</span> fonts** *(<span data-live="fonts-all">one more</span> if you count the monospace one)*, which is more than anyone would recommend. In my defense, each of them only shows up in one kind of place.

{% specimen(token="display", name="Poppins", role="My name, the nav and headings") %}Ian Cheung{% end %}
{% specimen(token="section", name="Crowd Pleaser", role="The big title at the top of each page") %}my notes{% end %}
{% specimen(token="body", name="Open Sans", role="Paragraphs, lists and buttons", class="small") %}I was born and raised in Hong Kong.{% end %}
{% specimen(token="tree", name="Atkinson Hyperlegible Next", role="The list of pages beside my story", class="tree") %}Contact me{% end %}
{% specimen(token="hand", name="Caveat", role="The handwriting on the wall") %}hi ian, nice wall{% end %}
{% specimen(token="stamp", name="Doto", role="The timer on my activity card and the code for the wall") %}<span data-live="clock">00:00:00</span>{% end %}
{% specimen(token="mono", name="Monospace", role="Code, and every paragraph when nerd mode is on", class="small") %}zola build && python3 main.py{% end %}

Poppins, Open Sans, Caveat and Doto are loaded from Google Fonts. The other two are hosted on my server. The monospace one is whatever your own device uses.

## Colours

Like any user-friendly website, this one supports both light and dark mode. **Light mode** uses navy on off-white and **dark mode** uses green on black. I wanted to keep the colors minimal, so I didn't add a second accent colour. The only exception is light mode's header, because the navy disappears against the photo, so I just used a brighter blue instead.

{{ swatches(tokens="accent, accent-bright, accent-fill, on-accent, paper, surface, ink, ink-muted, ink-faint, line") }}

The values above change when you switch modes. Go ahead and try.

## Buttons

There are <span data-live="buttons">a few</span> of them in the header on every page.

- **Nerd mode** turns every paragraph into monospace. That is all it does.
- **Music** plays a track and throws confetti. Right now the track is <span data-live="track">one of mine</span>. In December it turns into Jingle Bells.
- **Dark mode** is dark mode. Pretty self explanatory.

## The header

Click anywhere on a page once *(browsers do not let a website make sound before that)*, then move your mouse across the nav links. From left to right they play a **C whole-tone scale** in light mode and a **B-flat whole-tone scale** in dark mode, one note per link. Switching modes plays three notes too. The sounds are made by [Tone.js](https://tonejs.github.io/).

## Photos and icons

The photo on the home page and behind the header is one of <span data-live="photos">a few dozen</span> that I took, mostly around the Bay Area and Hong Kong. It shows a different one every time you reload, and its description sits at the bottom of the home page<span data-live-show="photo" hidden> *(this time you got <span data-live="photo"></span>)*</span>.

The icons are [Phosphor](https://phosphoricons.com/). The emojis are, well, unicode emojis.

## The wall

Every note on the [wall](/wall/) is drawn by someone I know, using [js-draw](https://github.com/personalizedrefrigerator/js-draw). To leave one you need a <span data-live="code-digits">short</span>-digit code from me, which changes every <span data-live="code-every">so often</span> and only works once. Feel free to ask me for the code! I will happily give it to you.

## The footer

The words in bold expand when you click them: <span data-live="foot-groups">a few of them</span>. The rest are ordinary links.

- **archives** has the <span data-live="archives">few</span> versions of this site that came before this one, starting from the one I made in 2021. I fixed what I could in them, but some of what they link to no longer exists, and some of those links are switched off.
- **tools** and **server** are the things I host for myself. Most of them is locked behind a password *(sorry)*.

Right after the links is the version, which right now reads <span data-live="version">v-something</span>. It is the number of archived versions plus one, followed by the commit the site was built from and its date.

## How it runs

Most pages are plain [markdown](https://www.markdownguide.org/) files, turned into HTML by [Zola](https://www.getzola.org/) {{ zola_version() }}. My class notes and my story are a little different: I write those in my own [Nextcloud](https://nextcloud.com/), and the class notes are shared straight from there, while the story is built by [Quartz](https://quartz.jzhao.xyz/).

A small [Flask](https://flask.palletsprojects.com/) <span data-live="flask"></span> server on Python <span data-live="python">3</span> takes care of the parts that need one: the wall and its codes, the card on the home page that shows what I am up to on Discord, and the message box under it *(which signs you in with Discord, so I know who is talking)*.

All of it runs in Docker on a single VPS that I rent. The code is on [GitHub](https://github.com/iancheung0202/iancheung.dev) if you want to look. This copy of the site was last built on {{ built() }}.
