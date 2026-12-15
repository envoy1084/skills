# Production sheet

Copy only the useful sections into the project's own working notes. Keep one current revision and a dated record of decisions. Use the user's existing project conventions.

## Decision record

| Item | Current choice | Source or assumption | Locked through |
| --- | --- | --- | --- |
| Audience and desired change | | | |
| Emotional turn or product proof | | | |
| Kit, logo, voice, palette and restrictions | | | |
| Format, placements, captions and crops | | | |
| Music, effects, usage scope and budget | | | |
| Delivery date, machine and review milestone | | | |
| Approved baseline and excluded directions | | | |

## Shot and asset records

Use stable IDs across the edit, render folders and cue sheet. Pick a single inclusive or half-open interval convention and label it. Keep timeline frames separate from source frame numbers.

```csv
shot,inclusive_in,inclusive_out,handles,viewer_question,action,result,source_id,lens_or_crop,contact,transition,copy,audio,proof,status
```

```csv
source_id,version,path,source,usage_scope,sha256,colorspace,alpha,credit,approved_by,replaces,used_in
```

## Timing

Example with a one-based picture timeline. Pass rational frame rates exactly. The output uses zero-based sample offsets and beats elapsed from the first picture frame. Resolve the script relative to the installed skill.

```csv
frame,event,role
1,room,continuity
8,catch releases,foreground
35,lid reaches stop,resolution
```

```sh
python3 scripts/cue_sheet.py cues.csv --first 1 --fps 24 --rate 48000 --bpm 120 > timing.csv
```

With changing tempos keep the absolute sample map. For each segment subtract the segment's first sample, divide by sample rate, multiply by its BPM/60 and add previous beats. For variable-rate footage use actual presentation timestamps.

## Review record

| Version and time | Observed issue | Locked elements | Smallest fix | Proof before and after | Result |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

For each pass answer what changed, what remains provisional, which shots depend on it and what earns a more expensive pass. For feedback requests include a playable reference with handles or a clearly labeled still. Do not force a review when the user asked for direct production.

## Handoff

Record relative paths to source, clean master, review movie, audio and caption versions. Save the actual rebuild or conform command, tool versions, color configuration, cache dependencies and missing permissions. Identify the last successful check and the next action if interrupted.
