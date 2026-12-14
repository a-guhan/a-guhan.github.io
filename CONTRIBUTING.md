# Working on this site

Plain HTML, CSS and JavaScript modules. There is no build step: GitHub Pages serves these files as they are.

    nix run            # serve at http://localhost:8000 (or: python3 -m http.server)
    nix develop        # a shell with node and eslint
    nix flake check    # lint and tests (or: npm test)

Open it through a server, not as a file: browsers do not load modules from `file://`.

Add homepage links in `src/data/projects.js`.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/data` | the history itself: facts, sources, voyages, places, music |
| `src/engine` | the canvas, the sketching tools, what is remembered between visits |
| `src/scene` | drawings: coast, king, sea, people, ships, and `shrine.js`, the inside of the Big Temple |
| `src/story.js` | whether we are on the shore or in the temple, whose voyage is being told, and where the ship is |
| `src/sound` | music and sea, made in the browser |
| `src/ui` | speech bubbles, the book, the map, the harbour list |
| `src/hunt` | the treasure hunt and its festival |

## Adding history

1. Add the source to `src/data/sources.js`, with `summary: true` if it is only a general overview.
2. Add the fact to a file in `src/data/facts`, in Tamil and English. A new subject gets its own file, listed in `index.js`.
3. `about` says who tells it. Someone new also needs an entry in `SUBJECTS`, a place in `src/ui/cast.js` and a drawing in `src/scene`.

The book, the hunt and the count all follow from the data. Fact ids are saved in visitors' browsers, so never change or reuse one.

A new Chola module must also be in the `modulepreload` list in `chola/index.html`; the tests say if one is missing.
