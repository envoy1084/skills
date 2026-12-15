---
name: cinematic-camera
description: "Plan, animate or repair camera moves, lens transitions, rack focus, speed ramps and continuity in Blender, real footage and motion graphics. Use for disconnected product shots, popping motion, flat slides or hidden cuts."
---

# Tie each move to an event

For every setup name the starting subject, what changes, where the eye lands and what motivates the exit. A locked view may best serve testimony or a precise demonstration. Use motion to reveal space, follow effort, shift attention or withhold information.

## Block with the edit

- Record frame range including handles, sensor fit, focal length, position, aim, roll, focus distance, shutter, subject size and center as fractions of the frame. Mark entry and exit direction. For live action record lens distortion and stabilization. Preserve eyelines and the action axis unless reorienting the viewer deliberately.
- Choose perspective by moving the camera. Choose framing with focal length. For horizontal sensor fit the visible width at perpendicular distance d is approximately d × sensor width / focal length. Use consistent units. Check actual projection for shift, distortion, anamorphic lenses and alternate crops.
- Block the complete move with proxies at final fps. Place a separate aim control and focus target. Avoid aiming directly through a pole of the tracking up axis. Track a point on the visible surface for macro work. Ease focus into the next subject slightly ahead of the intended read.
- Use a path for spatial shape and a separate distance curve for speed. Sample the path to build cumulative length and invert that table for even travel. Avoid assuming equal spline parameter steps cover equal distances.
- At joins match position and velocity in seconds. For cubic Hermite over duration T, normalized time u, use endpoints p0,p1 and tangents T v0,T v1. The basis weights are 2u³−3u²+1, u³−2u²+u, −2u³+3u², u³−u². Carry velocity through reveals. Inspect acceleration at joins. Hold a steady read without stopping every channel.
- Lead a turn with aim, allow the dolly to follow, then settle. Use subtle bank only if supported by the action. Animate breathing through framing or focus with restraint. Avoid a zoom, roll, focus pull and copy reveal all competing at once.

## Transition recipes

1. **Reflection bridge.** Track a real highlight into a lens or polished housing. Enlarge it until the reflection fills the gate. Match its screen position, direction and speed in the receiving shot. Change color inside the reflection. Pull out through the second surface. Check near clip, camera shadows and whether both edges are actually concealed.
2. **Foreground wipe.** Move a prop, doorway or piece of fabric across the optical axis. Size it at its camera distance using the gate formula plus margin. Check all four corners. A turning plate goes edge-on, so time the hidden cut while its broad face covers frame. Keep a single visible copy.
3. **Match action.** Cut on a wrist turn, foot strike or hinge passing the same angle. Match silhouette, screen velocity, light direction and scale. Preserve enough approach and follow-through to identify the action.
4. **Material handoff.** Let cloth fill the frame and change color while folds continue, or track a circular pulse into a grid that becomes a real interface. Keep one visual property continuous. Give the new state time to read.
5. **Sound bridge.** Let the next sound begin over the outgoing shot or carry the previous tail into the next space. A hard cut on a decision can feel smoother than an unmotivated wipe.

## Diagnose a pop

Render at least a short handle on either side. Inspect frame by frame without blur, then play at speed with the intended shutter. For a centered shutter of 0.5 frames inspect coverage from −0.25 through +0.25 at each relevant exposure. Check subframes, simulation state and visibility changes. Use separate plates with handles if motion vectors cross a teleport.

Track projected landmarks x,y and bounding size per frame. Plot or print successive deltas around the seam. A sign reversal, a one-frame size jump or an abrupt focus reset is a clue. Correct the curve or match the receiving shot before adding blur. For a lens wipe, inspect corner masks. For a character swap, compare contact, silhouette and eye height.

Review a low-cost full-cadence clip with and without sound, then the encoded version. Deliver the working rig or edit, transition frame list, any intentional discontinuities and a short proof covering the hardest join.
