---
name: film-production
description: "Plan and produce a film end to end, including product launches, live action, narrative shorts, software demos, music videos, brand spots and 3D animation. Use for multi-discipline work, resuming an existing production or planning review stages. For a single fix use the relevant specialist."
---

# Run a film production

Read [the intake guide](references/brief.md) first. For new work check for a brand kit and **ask for it when missing** alongside the essential brief. For unbranded work ask for story or performance references. Use only the passes that serve the project.

For revisions start by finding the latest **approved** movie, editable scene, audio session or build scripts, source artwork, notes and rejection history. Check durations and revision names against what the user actually liked. A newer experiment can be a rejected branch. Keep a playable baseline. On resume inspect the active job and last complete frame before launching another.

## Establish the scope

- Ideas only means pitch options and stop. For a requested frame review, show actual scene renders. For motion review, supply a playable low-cost edit with sound. For direct production, skip the review wait and run internal technical checks. A request for a mix leaves picture locked.
- Record audience, channel, single product promise, desired response, runtime range, aspect and safe areas, language, audio permissions, source constraints, budget and review point. Infer easy defaults from existing deliverables. Ask only for missing decisions that change the work.
- Separate locked choices, experiments and known failures. Keep a short ledger by timecode with the symptom, proposed fix, proof and affected dependencies. Resolve a backwards mechanism in the scene before scoring a bigger click.
- For a new launch, use one sentence a viewer could repeat after watching muted. For a teaser, pick one striking action and a memorable end image. A beautiful environment can carry a teaser and still leave a launch unexplained.

## Route the work

Use the named skill when available. Read its SKILL.md before that pass. If installed alone, follow the handoffs below. Keep one cue sheet and one set of versions throughout.

| Pass | Skill | Required handoff |
| --- | --- | --- |
| Story | film-direction | Beat sheet, verified claims, references, copy, shot purpose, ending |
| Music sketch | film-score | Tempo map, short hook, accents, quiet windows, room for the final decay |
| Asset | blender-character | Asset manifest, approved angles, materials, attachment points and isolated variants |
| Movement | blender-performance | Rig, pose library, contact markers, tested performance and secondary animation |
| Stage | blender-studio | Camera-readable lighting, physical type, screens, contact and reflection proofs |
| Lens | cinematic-camera | Camera and focus curves, transition coverage, low-res motion test |
| Edit | film-edit | Synced selects, continuity, picture lock, grade and captions |
| Audio | film-score then film-sound-design | Performed arrangement, effects, mix, separate aligned stems |
| Master | render-delivery | Verified picture, mix, movie, source and restart instructions |

Block stage, camera and performance together before refining any one. For a new film sketch a beat first, cut rough poses to it and let the camera inform the final arrangement. For locked picture score the edited events exactly. Do not stretch an approved cut to fit a loop.

## Working documents

Start from the [production sheet](references/production-sheet.md) for asset tables, review records and a runnable cue example. Keep these inside the production workspace according to local scratch rules. Never write client material into the installed skill.

1. Brief and ledger. Include revision, approved baseline path, what must survive, outstanding decisions and next review.
2. Asset manifest. Store source, usage scope, asset identifier, hash, crop, material assignment, rig version, palette, socket rules and visible name. Distinguish user labels from independently verified facts.
3. Cue CSV with `frame,event,role`. Use the first visible frame of the action, alongside a shot sheet with handles, lens, focus, contact, occlusion, lighting, copy and audio lead or tail. Label frame origin and frame rate explicitly. Use [the timing converter](scripts/cue_sheet.py) for constant tempo. For tempo changes, split at the change and carry the accumulated beat count.
4. Build record. Store software versions, paths relative to the project, render settings, fonts, simulation caches, seeds, color configuration, expected frame ranges, encode commands, sample rates and checksums.

## Pick the medium

- Live action and documentary. Prepare coverage, permissions, sound and a continuity log. Sync originals, cut for intent, then conform to camera originals, grade and mix. Use camera and stage principles on set. Skip Blender unless needed.
- Software. Work from the current build and real workflows. Capture clean plates, action and result. Use screen-native type. Protect sensitive data and avoid invented product behavior.
- Physical products. Confirm dimensions and brand fidelity. Choose tabletop footage, CAD, procedural models or a combination based on available assets and what the lens must see.
- Narrative and performance. Prioritize motivation, geography, emotion and breath. Keep examples of sales copy out of these edits. If the song is locked, mark phrases and downbeats before blocking action.
- Mixed media. Match lens, distortion, perspective, light, shadow, grain and color transforms at the join. Preserve a clean plate and masks.

## Spend time where it changes the film

1. Prove the riskiest idea first. Compare a hero macro to the reference at intended scale. Test a hard contact or transformation at playback speed. If either fails, repair the geometry, timing or concept now.
2. Block the full edit at final cadence. Review once muted, once audio-only and once together. Mark the first frame of each problem. Watch at phone size. For a demo check that a stranger could identify the input, change, output and next action. For a story check whether the turning point and emotional stakes come through.
3. Spend samples on representative stills before the entire sequence. Include dark and glossy frames, fastest movement, contact, type, UI and the finale. Respect any explicit stop for feedback.
4. Lock versions. For each note trace the dependency. A palette change can affect reflections in adjacent shots. An audio edit needs only a remux. A simulation change can invalidate later frames. Preserve the previous version.
5. Verify the exported file from first frame through the last decay. Report actual specs, important assumptions, skipped checks and where to find the editable source. Never imply a still proves motion or a meter proves a listening review.

Read [the worked 51-second film](references/identity-film.md) only when a CG demonstration is useful. It includes a complete cue map, decisions that failed and how to test a revision. Treat the example as one possible solution. Keep the next project's own identity.
