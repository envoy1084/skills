---
name: blender-performance
description: "Rig and animate Blender characters, hands, props and mechanisms. Use for believable acting, dance, contact, cloth, accessory follow-through, wrist flips, sliding feet, grasping, insertion and reusable performance controls."
---

# Animate intention, contact and weight

Inspect the actual hierarchy, rest transforms, object scale, rotation modes, actions, constraints, drivers, simulation frame range and evaluation order. Save a version before rebuilding a working rig. For a repair isolate the broken movement and preserve approved motion elsewhere.

## Rig the action

- Write the action as a verb, target, physical constraint and emotional result. Draw the start, anticipation, contact, extreme, recovery and hold in silhouette. Check from the actual camera and a perpendicular witness view.
- Give the rig independent world, travel, pelvis, chest, head, gaze, shoulder and limb controls. Keep deform bones separate from animator controls. Rigid panels rotate around engineering pivots. Soft areas need topology and weights tested at extremes. A folding product can use the same structure with hinge limits and stops.
- Define local axes and useful limits from the design. Lock directions a physical mechanism cannot travel. For a two-link reach with lengths a,b keep target distance between |a−b|+epsilon and a+b−epsilon. Move shoulder or body into reach. Do not stretch the forearm through the casing.
- Place the pole away from the shoulder–wrist line in the intended bend plane. Project the elbow onto that line and use the residual as a pole direction. When almost straight carry the previous stable direction. Check the opposite side independently.
- For FK/IK or space switches cache evaluated world matrices before the switch, solve controls in the new parent space including rest offsets, key both systems and verify the same world pose on both sides. Bake a duplicate before export. Keep the editable rig.

## Hands and feet

Build a relaxed pose with offset finger arcs. Give each digit independent base, middle and tip curl where anatomy permits, spread at the base and a thumb that crosses the palm. Distribute twist through the forearm. Respect mechanical stops. Inspect in profile with the prop visible.

| Action | Contact plan |
| --- | --- |
| Adjust glasses | Aim index and middle pads at the rim, curve remaining fingers, let the head meet the hand, move frame and pads together, release tips before elbow drops |
| Tap a control | Orient fingertip to surface, slow into contact, depress through the device's travel, release, let the wrist follow |
| Lift a handle | Establish web and thumb opposition, wrap fingers in sequence, transfer weight before lifting, settle after put-down, open before withdrawal |
| Fold arms | Establish lower forearm first, layer the other above it, keep wrists clear of torso, let shoulders settle asymmetrically |
| Walk or dance | Mark heel, sole and toe contacts, pin the active pivot in world space, transfer pelvis over support, roll onto toe before lifting |

Store reusable hand poses in local coordinates. Adapt to actual geometry. A slider alone rarely gives a clean grasp. For a held object choose one driving constraint at a time to avoid cycles. At handover match transforms and key ownership.

## Choreography

Give each subject a distinct rhythm and silhouette. For a reserved character lead with eyes then a small nod. For confidence use a forward weight transfer and delayed shoulder. For a dancer alternate compression, push, travel and catch. A two-step needs a free foot before its pivot. Stagger limbs, scarf, cable or chain behind the driving action. Do not give every channel the same ease.

For a flip plan takeoff and landing contact frames first. In seconds t over flight duration T, a level start and finish give center height h + g t(T−t)/2. Use consistent scene units. Set horizontal travel from launch velocity. Animate the center of mass, tuck to rotate faster, open before contact, compress knees and recover. Inspect shoe clearance and head arc. Avoid smoothing the airborne apex into a hover.

For cloth and loose parts start with a keyed proxy, pin attachments, build collision proxies, allow preroll and cache from a repeatable initial state. Review drag, overshoot and rest. Recompute after upstream timing or mesh changes. Protect the face, product mark and camera.

## Prove motion in evaluated world space

At each frame set the scene frame, fetch the dependency graph and read evaluated transforms. For bones use armature world matrix times evaluated pose bone matrix. Measure in a stable coordinate system.

1. **Insertion.** Put markers on leading end L, trailing end T, slot opening O and normalized inward direction n. Require (L−T)·n positive. Track (L−O)·n from negative to positive during entry. Check both lateral axes against the aperture including object thickness. A reversed chip can move in the correct direction.
2. **Grip and feet.** Measure pad against the moving prop in prop space. Check planted points against ground in world space. Log maximum slip during intended contact, with tolerances tied to shot scale. Ankle movement during a heel roll is expected.
3. **Twist.** For adjacent normalized quaternions use 2 acos(clamp(abs(dot(q0,q1)),0,1)). Compare peaks to surrounding frames and intended motion. Correct sign continuity before interpolation. Sample subframes for fast turns. Quaternion endpoints alone cannot distinguish a full revolution from rest.
4. **Screen proof.** Render lead-in, contact, release and adjacent handles. Loop at speed, then half speed with motion blur disabled. Render again with final shutter. Report the worst frame and remaining intersections. A clean still cannot certify a move.
