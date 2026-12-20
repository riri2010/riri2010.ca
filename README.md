# riri2010.ca

A point-and-click cabin, served by GitHub Pages. Plain HTML, no build step.

- `index.html` holds the page. The `SCENES` list near the bottom sets what each spot says or where it goes.
- `SHAPES` in `index.html` holds the clickable outlines, traced from the 3D model.
- The guestbook's visit count comes from the free Abacus counter (https://v2.jasoncameron.dev/abacus).
- Rooms are full-colour 400x250 pictures in `scenes/`. The page dithers them to the 256 colours in `palettes.json`, after drawing any animation from `EFFECTS`. After changing a picture, change `PICS` in `index.html` too, so browsers fetch the new one.
- The record player shuffles the YouTube videos listed in `songs.json`. It is a copy of the playlist, so new songs need to be added there.

`CNAME` ties the site to the domain, so don't delete it.
