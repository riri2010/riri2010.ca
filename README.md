# riri2010.ca

A point-and-click cabin, served by GitHub Pages. Plain HTML, no build step.

- `index.html` holds the page. The `SCENES` list near the top of the script sets what each spot says or where it goes.
- `scenes/` holds the rooms: full-colour 640x350 pictures, rendered in Blender. One picture pixel is always a whole number of screen dots, so the pixels stay the same size in every window; bigger windows just show more of the picture. The page dithers it to the 256 colours in `palettes.json` last, after drawing any animation from `EFFECTS`. `PICS` in `index.html` is a fingerprint of the pictures and sounds, so browsers fetch new ones after a change.
- `spots.json` holds the clickable shapes, pixel by pixel, rendered from the same 3D model. Each one is a box (x, y, width, height), then how many pixels are off, on, off, on.
- The stove room and the fireside have extra pictures: `-left` and `-right` are the same room lit from each side, blended to make the light flicker. `-mask` says what stands in front of the flames. `-loop` is a recording of the fire for computers that can't run the shader.
- For the windows, `-mask` says where the glass is clear, so snow falls behind the frame and the frost.
- Footprints build up with trips in and out of the cabin: `-2` and `-3` are the same views with more of them. `worn()` decides when.
- The front door opens before you go through it: `outside-door` and `door-door` are the door at 15, 35, 55 and 75 degrees, stacked top to bottom, drawn over the doorway (`DOORS` says where).
- Going from one scene to the next fades between the two pictures, before dithering. With reduced motion there is no fade and the door just opens.
- On a first visit the front door is outlined, until you've been inside once.
- `hearth-nb` is the shelf behind the stove without the binoculars, in each of the three lightings, used once they're taken.
- The U-turn arrow only shows in close-ups. Where you can turn left and right, turning gets you back.
- `sounds/` holds the wind, the stove, the fire, footsteps, the door and clicks: real recordings, made lo-fi (mono, 11 kHz, 8-bit), credited in the Credits book and `sounds/README.md`. Nothing plays until the first click or key press, and the speaker button in the footer turns everything off (remembered for next time). `AIR` in `index.html` sets which loops play where, and how loud.
- The bookshelf by the desk has a close-up (`books`), where some books are pages of the site. Clicking one opens it on a desk (`book.webp`), with its words from `books/<name>.html` laid over the pages, two at a time. To add a book: give it a spine in the 3D model, a scene like `credits` in `SCENES`, and its HTML file. On phones, where the pages would be too small, it opens as a plain page instead.
- The Credits book lists everything in the cabin I didn't make myself. New sounds, textures or models go in `books/credits.html`.
- The laptop on the desk has a close-up (`laptop`) with a desktop of program icons. Corlanes Hunts (from its own site) opens in a window over the cabin; closing the window unloads it. Align Five opens in its own tab, as a separate experience.
- `games/align-five/` is a web build of Align Five, my Unity puzzle game. Its files are gzipped and unpack themselves in the browser, so GitHub Pages can serve them as they are. To update it, copy a new WebGL build's `Build/` folder over this one.
- `tv.mp4` plays on the TV in the loft. `bed-tv.webp` is the light it throws on the bed.
- `ITEMS` in `index.html` lists things to pick up, with pictures in `items/`. The firewood and the binoculars are there so far.
- `ui/` holds the wooden header and footer, the arrows, the mouse pointers and the guestbook's handwritten digits.
- The guestbook's visit count comes from the free Abacus counter (https://v2.jasoncameron.dev/abacus).
- The record player shuffles the YouTube videos listed in `songs.json`. It is a copy of the playlist, so new songs need to be added there.

`CNAME` ties the site to the domain, so don't delete it.
