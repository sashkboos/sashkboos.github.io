## [Saleh Ashkboos's webpage](https://sashkboos.github.io)

A static page: plain HTML and CSS, no build step. Push to `main` and GitHub Pages serves it.

### Files

| File | What it holds |
| --- | --- |
| `index.html` | Home page: intro, About, News |
| `research.html` | Research page: papers grouped by topic, with the topic filter |
| `css/style.css` | All styling. Colours, font and column widths are variables at the top |
| `js/site.js` | The System / Light / Dark switch (both pages) and the topic filter (Research) |
| `js/figure.js` | The small quantization figure under the intro (optional) |
| `images/saleh.jpg` | Portrait, 480 x 480 |
| `images/favicon.svg` | Browser tab icon |

### Editing

- **Add a paper:** copy an `<article class="project">` block in `research.html` into the right topic. A template sits in the comment near the top of that file.
- **Add a topic:** in `research.html`, copy a whole `<div class="group row" data-topic>` block and change its `<h3>`. Its filter button appears on its own. A group without `data-topic` gets no button and shows only under "All".
- **Add news:** in `index.html`, copy one `<li>` line to the top of the current year. For a new year, copy a whole `<div class="group row">` block.
- **Change the look:** edit the variables in the `:root` block of `css/style.css`. Dark values sit right below it, in two identical blocks (one for the system setting, one for the Dark button).
- **Add a page:** copy `research.html`, change its `<title>`, `<h1>` and content, and add a link to it in the `<nav>` of every page.
- **Remove the figure:** delete `<figure class="signal">` and the `figure.js` script tag from `index.html`.

### Preview locally

```
python3 -m http.server
```

Then open http://localhost:8000.
