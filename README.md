# NYC Lean

The website for **NYC Lean**, a community for the [Lean](https://lean-lang.org)
theorem prover and formal methods in New York City.

Live at **[lean.nyc](https://lean.nyc)**.

## Overview

A static site built with plain HTML, CSS, and vanilla JavaScript. There is no
build step and no framework. Page motion is provided by [GSAP](https://gsap.com),
vendored locally. The site is deployed to GitHub Pages by a GitHub Actions
workflow.

## Repository structure

```
.
├── .github/workflows/deploy.yml   GitHub Pages deployment
├── .editorconfig
├── .gitignore
├── LICENSE
├── README.md
├── materials/                     printable materials (not served)
│   └── flyers/subway-flyer/       subway map flyer: PDF and build script
└── site/                          everything served at lean.nyc
    ├── index.html                 home page
    ├── about.html                 served at /about (nonprofit details)
    ├── calendar.html              served at /calendar
    ├── members.html               served at /members (forwards to the organizers on /about)
    ├── chat.html                  served at /chat (forwards to the chat invite link)
    ├── 404.html
    ├── CNAME                      custom domain (do not delete)
    └── assets/
        ├── css/tokens.css         design tokens (colors, type, spacing)
        ├── css/style.css          all styles, built from the tokens
        ├── js/app.js              event rendering and GSAP motion
        ├── js/events.js           meetup data (edit this to add meetups)
        ├── img/                   favicon.svg, logo.svg
        └── vendor/gsap/           GSAP (gsap.min.js, ScrollTrigger.min.js)
```

## Local development

Run the dev server, which mimics GitHub Pages clean URLs so that `/calendar`
and `/about` resolve exactly as they do in production:

```bash
python3 scripts/serve.py        # http://localhost:8000
```

A plain `python3 -m http.server --directory site` also works, but it will 404
on the extensionless `/calendar` and `/about` paths.

## Editing content

### Meetups

All events live in [`site/assets/js/events.js`](site/assets/js/events.js) as a
single list. Each entry looks like:

```js
{
  date: "2026-06-07",   // YYYY-MM-DD, required
  time: "2:00 PM",       // free text, "" if unknown
  location: "Mori",      // free text, "" if none or private
  rsvpUrl: "https://luma.com/...", // optional Luma event link; shows a Register button
  title: "Textbook companion planning", // optional; omit for a regular meetup
  description: "..."     // optional, shown on the calendar page
}
```

Add the next meetup at the top of the list. Order does not matter, since
entries are sorted by date. Events with a future date appear under "Upcoming";
once a date passes, they move to "Past" automatically. The home page shows the
next three upcoming events as talk titles and speakers; each links to its entry on
the calendar page, which has the abstract, time, location, and registration link. For talks, add a `talk` object; its `title` becomes
the event heading.

### Chat

The community chat is the NYC Lean Slack at
[nyc-lean.slack.com](https://nyc-lean.slack.com). [`lean.nyc/chat`](https://lean.nyc/chat)
forwards visitors to the workspace's shared invite link, which is set never to
expire, so anyone can join. To replace the link (for example, after deactivating
it under *Invite people → Invite link → Edit settings* in Slack), update the join
URL in [`site/chat.html`](site/chat.html). Every other page links to `/chat`, so
no other file needs to change.

The old Zulip server at [chat.lean.nyc](https://chat.lean.nyc) closes on
January 31, 2027; until then its front page announces the move to Slack.

### Organizers

The organizers are listed under *Organizers* in [`site/about.html`](site/about.html),
with one `.member` block per person. The old community page at `/members` forwards there.

### Flyers

Each flyer has its own folder in [`materials/flyers/`](materials/flyers) with the
print-ready PDF and the code that makes it. The
[subway flyer](materials/flyers/subway-flyer/subway-flyer.pdf) is 11 x 17 in and scales
down to Letter. To change it, edit its
[`build.py`](materials/flyers/subway-flyer/build.py) and rebuild (needs
[uv](https://docs.astral.sh/uv/) and Google Chrome):

```bash
uv run materials/flyers/subway-flyer/build.py
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which publishes the `site/` directory to GitHub Pages. The custom domain is
configured in the repository's Pages settings and pinned by `site/CNAME`; HTTPS
is enforced.

## Contributing

Pull requests are welcome. To add a meetup, edit the file described
above and open a PR.

## License

Released under the [MIT License](LICENSE).
