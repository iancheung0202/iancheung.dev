+++
title = "colophon"
description = "The fonts, colours and software behind this site, for anyone curious."
template = "colophon.html"
+++

## fonts

I use six fonts, which is more than anyone would recommend. Each one only shows up in one kind of place.

{% specimen(token="display", name="Poppins", role="my name, the nav and headings") %}Ian Cheung<br>growing up in hong kong{% end %}
{% specimen(token="section", name="Crowd Pleaser", role="the big title at the top of each page") %}my notes{% end %}
{% specimen(token="body", name="Open Sans", role="paragraphs, lists and buttons", class="small") %}I was born and raised in Hong Kong. I was relatively surprised by how little people know about the history of and way of life in Hong Kong.{% end %}
{% specimen(token="tree", name="Atkinson Hyperlegible Next", role="file and folder names", class="tree") %}Fall 2026<br>Stat 134<br>Overview.md{% end %}
{% specimen(token="hand", name="Caveat", role="the handwriting on the wall") %}hi ian, nice wall{% end %}
{% specimen(token="stamp", name="Doto", role="timestamps and the six-digit codes") %}2026-11-07 13:08 PST{% end %}
{% specimen(token="mono", name="monospace", role="code, and everything when nerd mode is on", class="small") %}zola build && python3 main.py{% end %}

Poppins, Open Sans, Caveat and Doto are loaded from Google Fonts. The other two are hosted here.

## colours

Light mode is navy on off-white and dark mode is green on black. I didn't want a second accent colour, so links, labels and anything selected all share the one.

{{ swatches(tokens="accent, accent-bright, accent-fill, on-accent, paper, surface, ink, ink-muted, ink-faint, line") }}

The values above are read from the page you are looking at, so they change when you switch modes.

## sound

Press the music note in the header, then move your mouse across the nav links. They play a C whole-tone scale in light mode and a B-flat whole-tone scale in dark mode. The same button turns on the confetti.

## icons and photos

The icons are [Phosphor](https://phosphoricons.com/). The background photos are ones I took.

## how it runs

The pages are markdown files built by [Zola](https://www.getzola.org/). My class notes live in my own [Nextcloud](https://nextcloud.com/) and are shared straight from there. A small [Flask](https://flask.palletsprojects.com/) server handles the parts that need one: the wall and its codes, the card on the home page that shows what I'm doing on Discord, and the message box under it.

All of it runs in Docker on a VPS I rent. The code is on [GitHub](https://github.com/iancheung0202/iancheung.dev).
