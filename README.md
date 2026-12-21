# riri2010.ca

A point-and-click cabin, served by GitHub Pages. Plain HTML, no build step.

- `index.html` holds the page. The `SCENES` list near the top of the script sets what each spot says or where it goes.
- `scenes/` holds the rooms: full-colour 640x350 pictures, rendered in Blender. One picture pixel is always a whole number of screen dots, so the pixels stay the same size in every window; bigger windows just show more of the picture. The page dithers it to the 256 colours in `palettes.json` last, after drawing any animation from `EFFECTS`. `PICS` in `index.html` is a fingerprint of the pictures and sounds, so browsers fetch new ones after a change.
- `spots.json` holds the clickable shapes, pixel by pixel, rendered from the same 3D model. Each one is a box (x, y, width, height), then how many pixels are off, on, off, on.
- The stove room and the fireside have extra pictures: `-left` and `-right` are the same room lit from each side, blended to make the light flicker. `-mask` says what stands in front of the flames. `-loop` is a recording of the fire for computers that can't run the shader.
- For the windows, `-mask` says where the glass is clear, so snow falls behind the frame and the frost.
- Footprints build up with trips in and out of the cabin: `-2` and `-3` are the same views with more of them. `worn()` decides when.
- The way round to the clearing out back wears in too, the more you go back and forth: `outside-yt` holds that trail at three levels, laid over whichever door path is showing (`YTRAIL` says where, `trodden()` decides when).
- The front door opens before you go through it: `outside-door` and `door-door` are the door at 15, 35, 55 and 75 degrees, stacked top to bottom, drawn over the doorway (`DOORS` says where).
- Going from one scene to the next fades between the two pictures, before dithering. With reduced motion there is no fade and the door just opens.
- Clickable things glow (no outline) when pointed at, only on the things themselves: what shows through gaps in them, like the wall between the stair rails, doesn't glow. Clicks use a second shape in `spots.json`, convex round each piece of a spot (never more than 16 px from it), so those gaps still count. On a first visit the front door glows until you've been inside once.
- `hearth-nb` is the shelf behind the stove without the binoculars, in each of the three lightings, used once they're taken.
- The U-turn arrow only shows in close-ups. Where you can turn left and right, turning gets you back.
- `sounds/` holds the wind, the stove, the fire, footsteps, the door, the trunk lid, the tarp, the keys and clicks: real recordings, made lo-fi (mono, 11 kHz, 8-bit), credited in the Credits book and `sounds/README.md`. Nothing plays until the first click or key press, and the speaker button in the footer turns everything off (remembered for next time). `AIR` in `index.html` sets which loops play where, and how loud.
- The bookshelf by the desk has a close-up (`books`), where some books are pages of the site. Clicking one opens it on a desk (`book.webp`), with its words from `books/<name>.html` laid over the pages, two at a time. To add a book: give it a spine in the 3D model, a scene like `credits` in `SCENES`, and its HTML file. On phones, where the pages would be too small, it opens as a plain page instead.
- The Credits book lists everything in the cabin I didn't make myself. New sounds, textures or models go in `books/credits.html`.
- The laptop on the desk has a close-up (`laptop`) with a desktop of program icons. A program opens in a window over the cabin, with a button to open it in its own tab; closing the window unloads it. Corlanes Hunts runs from its own site.
- `games/snowmobile/` is the snowmobile ride: an N64-style WebGL 2 game over the real valley (the same height map as the mountains and the trail map, in `games/snowmobile/world/`). With the snowmobile keys, clicking the sled out back opens it full-window over the cabin; leaving it brings you back to the clearing.
- `games/align-five/` is a web build of Align Five, my Unity puzzle game. Its files are gzipped and unpack themselves in the browser, so GitHub Pages can serve them as they are. To update it, copy a new WebGL build's `Build/` folder over this one.
- `tv.mp4` plays, silent, on the TV in the loft (the video element sits in the page, invisible, so phones hand its pictures to the canvas). `bed-tv.webp` is the light it throws on the bed.
- `ITEMS` in `index.html` lists things to pick up, with pictures in `items/`: the firewood, the binoculars, the trail map from the trunk and the snowmobile keys from the card board. Taken things leave their place empty: `cards-nk` and `trunkopen-nm` are the bits of picture without them, and `PATCHES` says where they go.
- The binoculars are used by clicking them in the inventory, then clicking what to look at. The mountains get a close-up of the fire lookout on a summit (`lookout`); the shelf behind the stove takes them back.
- The trunk by the stove has a close-up (`trunk`, and `trunkopen` with the lid up). The way round the right side of the cabin leads to the clearing out back (`yard`, and `yardopen` once the tarp is off the snowmobile, which is remembered); the gap beside the cabin there leads back round front.
- The trail map from the trunk unfolds over the picture from the inventory (`map.webp`; drag to move it, wheel, pinch or the buttons to zoom). It is drawn from the same height map as the mountains, so the two agree. Every name on it is made up.
- The trees outdoors sway in the wind: `*-sway.webp` says how far up its tree each pixel is (red) and how much of it is tree (green); the page redraws the trees in bands, a fraction of a pixel aside. It stops for people who ask for reduced motion.
- `ui/` holds the wooden header and footer, the arrows, the mouse pointers and the guestbook's handwritten digits.
- The guestbook's visit count comes from the free Abacus counter (https://v2.jasoncameron.dev/abacus).
- The record player shuffles the YouTube videos listed in `songs.json`. It is a copy of the playlist, so new songs need to be added there.

`CNAME` ties the site to the domain, so don't delete it.
