---
name: render-delivery
description: "Benchmark, preview, render, resume, patch, master and verify films with Blender, FFmpeg and FFprobe. Use for render estimates, isolated fixes, stream-copy audio replacements, frame integrity, loudness and final handoff."
---

# Deliver a reproducible movie

Find the approved timeline, active render, last verified frame, expected dimensions, pixel aspect, frame rate, frame origin, range, color pipeline, audio spec and review instructions. Preserve the original. Use a versioned output directory. Check available storage and dependencies before long work.

## Preview and benchmark

- **Motion.** Preserve final cadence, camera path, timings and sound. Lower dimensions, shading cost, subdivisions and samples. Use cached proxies or viewport renders where suitable. Verify proxies have matching pivots and bounds. Skipping frames hides pops.
- **Look.** Render hero, darkest, highlight, hair or glass, fast wipe, contact, smallest lettering and busiest frames. Test a short consecutive span for denoiser flicker, motion blur, focus and aliasing.
- **Example only.** A 2:1 film might use 480 × 240 at two samples for timing, 1248 × 624 at seven for scouting and 1920 × 960 for delivery. Set final samples from visible noise and temporal stability. Never infer quality from those numbers alone.
- Verify CPU or GPU selection in actual logs. Compare representative warm frames, not just startup. Benchmark concurrent jobs before using them. Multiple jobs sharing memory can slow each other down. Account for compilation, caches, heat, storage and compositing.
- Estimate each shot as remaining valid frame count times median seconds per frame for comparable work, divided by measured parallel throughput relative to one worker. Add startup, encoding and review. Give a range with slower samples. For requested updates use actual completed counts and recent throughput at the requested interval. Say when progress is stalled.

## Produce and repair

Render numbered frames to a new directory. Use a suitable intermediate such as scene-linear EXR for grading or correctly transformed lossless frames for direct encoding. Log camera, frame range, seed, software and device. Preserve simulation preroll. Check incomplete files by decoding, not mere existence. Compare expected and found frame numbers and rerender only missing or invalid spans.

For a local fix trace affected shadows, motion blur, simulations and compositing handles. Render before, through and after contact. Merge only the verified changes with the original lossless sequence. Compare hashes outside the change. Encoding again can alter otherwise identical pictures. If exact compressed stream preservation is required, use compatible closed GOP boundaries and verify decoded frames after joining. Avoid an arbitrary mid-GOP splice.

For audio-only changes, check that source and mix start together and have equal intended durations. Example for one video and one replacement mix in a compatible MP4. Explicitly preserve additional subtitle or language tracks when required.

```sh
ffmpeg -n -i approved.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart review.mp4
ffmpeg -v error -i approved.mp4 -map 0:v:0 -c copy -f hash -hash sha256 -
ffmpeg -v error -i review.mp4 -map 0:v:0 -c copy -f hash -hash sha256 -
```

Do not hide a length mismatch by truncating the longer stream. Inspect timestamps as well as hashes. To preserve VFR footage retain its presentation timeline. Convert to constant frame rate only under a deliberate conform plan.

## Verify

Use [the media check](scripts/check_media.py) with Python 3, FFmpeg and FFprobe. Pass the actual delivery contract. It checks the first picture and audio streams, decodes them and compares count, size, average frame rate, start and duration. It assumes a constant-rate master with declared stream durations. It cannot judge content sync.

```sh
python3 scripts/check_media.py review.mp4 --frames 720 --fps 24 --size 1920x1080 --rate 48000
ffmpeg -hide_banner -i review.mp4 -map 0:a:0 -af ebur128=peak=true -f null -
```

- Inspect timing at beginning, middle and end. Check contact frames against actual attacks. For a remux compare decoded audio against the mix using cross-correlation of distinctive windows and check for drift. Account for encoder priming and padding.
- Review all scene boundaries, abrupt brightness changes, suspected freezes, black frames, unreadable titles, missing textures and final tail. A solid frame can be a deliberate wipe. Check adjacent frames before rejecting it.
- Check playback on intended aspect ratios and audio systems where available. Confirm display transform and metadata agree. Inspect a decoded frame beside the reference in the same color space.
- Reopen the editable project away from its build directory. Verify fonts, linked libraries, external caches, audio, plates, textures and render scripts. Pack allowed dependencies and provide relative paths for the rest.
- Return the movie, review stills if requested, full mix, aligned stems, editable sources and concise regeneration notes. Report tested specs and limits. Clean only authorized redundant scratch after checking dependencies and preserving recovery copies.
