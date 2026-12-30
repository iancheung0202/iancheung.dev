+++
title = "work"
description = "Four things I built and still run, and the parts of each that do not fit on a resume."
template = "work.html"
+++

<!-- Each project: a heading, an aside (role, dates, links, tools), then the writing.
     {{/* fig(src, alt, caption) */}} shows a file from static/img/work. {{/* diagram(name) */}} shows a drawing from templates/shortcodes/diagram.html. -->

## Lemon

{% aside() %}
The timing system for Berkeley Math Tournament.

Logistics & IT Manager<br>September 2026 to present

[A tour of Lemon, with photos from the day](https://lemon.berkeley.mt/about)

React, TypeScript, FastAPI, PostgreSQL, AWS
{% end %}

Berkeley Math Tournament puts about 2,000 students and 300+ volunteers into 60+ rooms, and every test in every room is timed. Lemon does the timing. Each room has a countdown on its projector and a page where the proctor starts it, and headquarters has one page that shows every room at once. I designed it and led the build.

{{ fig(src="lemon-wheeler.webp", alt="A full auditorium facing a large projected countdown", caption="Wheeler Auditorium on the day. The countdown on the screen is Lemon.") }}

### No screen counts down

Nothing in Lemon subtracts a second at a time. The server saves the moment a round started and every pause since, and each screen works out the time left from that list. A projector that loses its connection keeps showing the right time, and a laptop that wakes from sleep is right the moment it wakes.

{{ diagram(name="lemon") }}

### What I took out

The first plan let a proctor press Start or Pause without a connection and sent the press later. Five weeks before the tournament I cut it. A press that is waiting to be sent means a room's screen shows something headquarters has never heard of, and when the connection comes back somebody has to settle the difference in front of a volunteer.

So a press needs a connection. If a room is offline, the proctor tells headquarters, and staff start or pause that room from their page. The clock on the projector keeps running either way.

{{ fig(src="lemon-dashboard.webp", alt="A table of rooms, each with its status, time remaining, round and controls", caption="The headquarters page, shown with demo rooms. Each row is a room: its clock, whether its proctor and projector are connected, and the controls to step in.") }}

### One CPU

The plan was to rent a bigger server for the day. AWS turned the request down and left the account with one vCPU, so the question became how much one could carry.

The load test plays a whole tournament at several times the real size: hundreds of rooms that all press Start within a few seconds, with dashboards watching. I ran it against the real server until it stopped, which was just under 7,000 devices, and then left a run going for eight hours. The day itself needed 200+ screens.

## Student verification

{% aside() %}
For the official UC Berkeley Discord server, run by Student Affairs.

Discord Community Intern

FastAPI, JavaScript, Polars, Google Sheets API
{% end %}

The server has 13,000+ members, and each one is checked against the university's rosters before they are let in. Staff used to open several roster spreadsheets, 100,000+ rows between them, and search them one at a time. It took about two minutes a student.

Now there is one search. It checks every roster and says which one matched, so staff know which kind of student they are looking at without opening anything.

{{ diagram(name="verify") }}

### A third of the usernames were wrong

Students used to type their own Discord username into the form. When I checked what they had typed against the accounts that existed, a third did not match, and each of those was a student staff had to chase. The form now fills the username in from the account the student is signed in with, so there is nothing to mistype.

## Subscriber Role

{% aside() %}
A Discord bot that gives a role to a creator's YouTube subscribers.

700+ servers<br>120,000 members<br>16,000 linked YouTube accounts

[subscriber.iancheung.dev](https://subscriber.iancheung.dev)<br>[Source on GitHub](https://github.com/iancheung0202/Subscriber-Role)

discord.py, FastAPI, PostgreSQL, Google OAuth
{% end %}

A creator adds the bot to their Discord server and names their YouTube channel. A member who subscribes to that channel links a YouTube account and gets a role, which the creator can use to open channels or perks to subscribers only.

{{ diagram(name="subscriber") }}

### Being allowed to keep running

Reading who somebody subscribes to counts as sensitive access, and Google only keeps granting it to an app that passes a review by an outside assessor. Subscriber Role passed, and stayed online while it was being reviewed.

Most of what the review looks at is what the bot does not do. It asks for read-only access to YouTube and nothing else in a Google account. The tokens it stores are encrypted, and one that has not been used for a while is deleted.

### Taking the role back

Giving the role is the easy half. A subscriber who later unsubscribes should lose it, and YouTube only allows a fixed number of questions a day. A background job rechecks linked accounts in small batches inside that allowance, and comes back to members who are subscribed less often than to members who were not.

## Fischl

{% aside() %}
A multipurpose Discord bot.

February 2022 to present

In servers totalling 300,000+ users

[fischl.app](https://fischl.app)<br>[Source on GitHub](https://github.com/iancheung0202/Fischl)

discord.py, Flask, PostgreSQL, Prometheus, Grafana
{% end %}

Fischl is the first thing I built that strangers depended on. It runs support tickets, welcome messages, co-op requests, chat minigames and birthdays for the servers it is in, and it has a website where a server's staff change its settings.

{{ fig(src="fischl.webp", alt="Two of Fischl's features as shown on its website: support tickets and co-op requests", caption="Tickets and co-op requests, as shown on fischl.app.") }}

### Almost all of the traffic is noise

About 98% of what Discord sends the bot is one kind of message: somebody, somewhere, went online or offline. Only two features care. Fischl now throws the rest away before reading them, and it no longer keeps a list of every member of every server in memory. That is what lets it share a small server with everything else I host.

### Old code, kept working

I wrote most of it by hand in high school, and it shows. The work now is cleaning it up one feature at a time without changing what anybody sees: every message, button and command has to behave as it did before. Each cleanup comes with tests, and the bot restarts as rarely as I can manage, because every restart takes it offline in hundreds of servers for about half a minute.
