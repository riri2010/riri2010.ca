# Sounds

Every sound here is a real recording from Freesound, trimmed, levelled and looped, then made lo-fi like the cabin's: mono, 11 kHz, 8-bit WAV. None are synthesized. `tools/sounds.py` makes them from the downloaded previews; `sounds.json` gives each one's length in samples, the volume that brings it back to its place in the mix, and (for the engine) roughly what revs it was recorded at.

All are CC0 (public domain) except the scream (CC BY 3.0), the lake's bubbles (CC BY 4.0) and the engine stop (CC BY 3.0), credited below. Thank you to the recordists:

| File | Recording | By |
|---|---|---|
| `idle.wav` | Skidoo Skandik engine | [SoundsLikeYukon](https://freesound.org/people/SoundsLikeYukon/sounds/726286/) |
| `mid.wav` | snowmobile start, idle, pull away fast speed crisp sharp | [kyles](https://freesound.org/people/kyles/sounds/450949/) |
| `high.wav` | snowmobile onboard or following driving fast speed good | [kyles](https://freesound.org/people/kyles/sounds/450930/) |
| `land-1.wav`, `land-2.wav` | Hard Impact on Snow | [Elements-Library](https://freesound.org/people/Elements-Library/sounds/683789/) |
| `scream.wav` | Robin - Scream, the third of the three (CC BY 3.0) | [TeamMasaka](https://freesound.org/people/TeamMasaka/sounds/197426/) |
| `thud.wav` | Hard Impact on Snow, the same hit as `land-1` with its full tail, played pitched down | [Elements-Library](https://freesound.org/people/Elements-Library/sounds/683789/) |
| `wind.wav` | forest light wind through bare trees winter (the cabin's wind, a shorter loop) | [kyles](https://freesound.org/people/kyles/sounds/637566/) |
| `quad/loop_idle.wav` | Quad Bike_ATV Engine: the idle (the quad, summer) | [Alex_hears_things](https://freesound.org/s/379915/) |
| `quad/loop_low.wav`, `quad/loop_mid.wav`, `quad/loop_high.wav` | ATV foley & drive in woods: the revs, slowed 12% (the quad, summer) | [CS279](https://freesound.org/s/315967/) |
| `scream-under.wav` | Man Drowning Underwater: the lake gag's scream, the owner's "bathtub" pick | [simonjeffery13](https://freesound.org/s/752733/) |
| `glug.wav`, `bubble-big.wav`, `bubble-last.wav` | Bubbling, Large, A.wav: the lake gag's glugs and bubbles (CC BY 4.0) | [InspectorJ](https://freesound.org/s/398808/) |
| `splash.wav` | Water Splosh: the quad going into the lake | [benj500](https://freesound.org/s/545823/) |
| `engine-drown.wav` | Motorcycle engine stop, low-passed: the quad's engine drowning (CC BY 3.0) | [dycmaster](https://freesound.org/s/368210/) |

Also downloaded for later, not used yet: snowmobile pull up stop engine shut off, by [kyles](https://freesound.org/people/kyles/sounds/450943/).

The quad's four loops (both recordings CC0) were cut, levelled and toned for the owner, who chose the plain tone, then made 11 kHz 8-bit here like the rest. The lake gag's six pieces (`splash`, `engine-drown`, `scream-under`, `glug`, `bubble-big`, `bubble-last`) were picked by the owner on 22 December 2026, cut, filtered and levelled from those four recordings (nothing synthesised), and timed in the ride to the owner's reference mix. They load only in summer on the quad. (`tools/sounds.py` rewrites `sounds.json` from scratch, so add the quad and lake entries back if it is rerun.)

One slot is left open: `falls`, a loop for the remote creek's waterfall in summer (it plays louder the nearer you are to the falls). It is `null` in `sounds.json` until the owner picks a recording; then put `falls.wav` here and give the slot its `[length, volume, 0]` like the others, and the game loads it. Nothing has been chosen or made for it.
