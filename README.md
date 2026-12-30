# One More Chance

A 135 s, 1080x1920, 30 fps (4050 frames) blocky Roblox-style animated short, rendered entirely on GitHub Actions.
The script, scene by scene, is in [PLAN.md](PLAN.md). This file is how to make it.

## Look (from the reference screenshots)
Bright saturated colours, rounded block characters with drawn faces, clean houses with trims and bushes, soft shadows, light bloom, one-word captions with a black outline.

## How it works
| File | Job |
|---|---|
| `src/lib.js` | Character rig, drawn facial expressions, watches with the ten-second ring |
| `src/sets.js` | Town, corridor, court, cafeteria, school steps, sloping street, vehicles, dog, bike |
| `src/film.js` | Every shot with its start time (`SHOTS`). `renderFrame(t)` draws any moment, so rewinds are just time run backwards |
| `lines.json` | Dialogue: start time, speaker, exact script line, longest allowed length |
| `audio.py` | Kokoro voices, music per scene, sound effects, caption timing |
| `render.mjs` | Headless Chrome draws frames, ffmpeg encodes them |

## Steps to follow
1. Change a shot in `src/`, then push. The **preview** workflow publishes contact sheets (time printed on each frame) as a pre-release.
2. Check the sheets against the checklist below. Fix and push again until every line passes.
3. Run the **render** workflow (Actions, render, Run workflow). It makes the audio, renders 20 parts in parallel, joins them, checks for exactly 4050 frames and publishes the MP4 as a release.
4. Watch the whole MP4 with sound. Note timestamps of anything wrong, fix, repeat.

To change a line or its timing, edit `lines.json` only. The audio log prints each line's length against its slot.

## Checklist
- [ ] 0-17: aerial, push to Jay's watch, residents press watches, coffee returns, cyclist reverses, dog jumps back, Jay shows off, bus, traffic lights, shops
- [ ] 17-39: banana slip undone, shot hits Max then scores, lunch tray saved, Max and Jay lines
- [ ] 39-58: Nia on the steps, Jay laughs and leaves, slow dolly to her watch
- [ ] 58-76: walk, bike, red ball, van, "NIA! STOP!", eyes, wheel, ball, music cut
- [ ] 76-95: REWIND USED, pressing does nothing, van, dive, slow motion
- [ ] 95-117: Nia grabs his wrist, freeze, one continuous ten-second rewind, safe on pavement, van passes
- [ ] 117-135: sunset walk, Jay checks his watch, long shadows, pullback, fade, end card
