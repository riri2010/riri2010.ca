# riri2010.ca

A point-and-click cabin, served by GitHub Pages. Plain HTML, no build step.

- `index.html` holds the page. The `SCENES` list near the top of the script sets what each spot says or where it goes.
- `scenes/` holds the rooms: full-colour 640x350 pictures, rendered in Blender. One picture pixel is always a whole number of screen dots, so the pixels stay the same size in every window; bigger windows just show more of the picture. The page dithers it to the 256 colours in `palettes.json` last, after drawing any animation from `EFFECTS`. After changing a picture, change `PICS` in `index.html` too, so browsers fetch the new one.
- `spots.json` holds the clickable shapes, pixel by pixel, rendered from the same 3D model. Each one is a box (x, y, width, height), then how many pixels are off, on, off, on.
- The stove room and the fireside have extra pictures: `-left` and `-right` are the same room lit from each side, blended to make the light flicker. `-mask` says what stands in front of the flames. `-loop` is a recording of the fire for computers that can't run the shader.
- For the windows, `-mask` says where the glass is clear, so snow falls behind the frame and the frost.
- Footprints build up with trips in and out of the cabin: `-2` and `-3` are the same views with more of them. `worn()` decides when.
- `tv.mp4` plays on the TV in the loft. `bed-tv.webp` is the light it throws on the bed.
- `ITEMS` in `index.html` lists things to pick up, with pictures in `items/`. The firewood is the first one.
- `ui/` holds the wooden header and footer, the arrows, the mouse pointers and the guestbook's handwritten digits.
- The guestbook's visit count comes from the free Abacus counter (https://v2.jasoncameron.dev/abacus).
- The record player shuffles the YouTube videos listed in `songs.json`. It is a copy of the playlist, so new songs need to be added there.

`CNAME` ties the site to the domain, so don't delete it.
