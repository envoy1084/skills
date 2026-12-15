---
name: blender-character
description: "Build reusable Blender characters, mascots, props and physical product models from brand assets, drawings, CAD or photos. Use for geometry, likeness, surface realism, UVs, materials, variants, attachment points and model review."
---

# Build for the closest approved shot

Find or request the kit, uncompressed art, orthographic or multi-angle references, dimensions, structural constraints, intended motion and tightest crop. Distinguish geometry seen in source views from invented rear details. For recognizable subjects use authorized supplied sources as applicable. Preserve the original import and license record.

## Establish a model contract

1. Set units and axes. Convert millimeters to meters once when using meter units. Check against a known dimension. Record front, up, origin, scale, pivot, symmetry and motion range. Test imports for flipped normals and negative scale.
2. Make a silhouette blockout. Match a reference camera before changing geometry. A wide-angle photo can exaggerate proportions. Compare front, profile, three-quarter, back and the hero lens. Overlay landmarks such as eye spacing, edge radius, cap seam and panel gap.
3. Separate fixed shell, deforming parts, mechanisms, glass, inserts, decals and accessories. Name meshes and sockets by function. Put origins on hinges, axles and grasp points. Leave room for actual travel. Keep a neutral assembled pose and exploded inspection view.
4. Decide what needs geometry from screen size. At distance d with horizontal field of view a and image width W, one pixel near the optical axis spans roughly 2d tan(a/2)/W world units. Build silhouette, occluding seams, readable grooves and broad highlights in geometry. Use normal or roughness maps for finer detail. Check subpixel texture in motion for shimmer.

## Model in passes

- Match primary volumes first. Use sectional profiles for a bottle, controlled rounded corners for industrial housings and continuous loops around deforming faces. Compare negative space and weight distribution at thumbnail size.
- Add manufactured transitions. Shell thickness, bevels, gasket compression, clearance, return edges, cable strain relief and fastener recesses explain assembly. Size each from references. Do not sprinkle unrelated screw heads onto smooth designs.
- Inspect under a moving strip light. Fix pinching, faceting, doubled surfaces, shading seams and abrupt curvature changes. Use weighted normals where appropriate on hard surfaces. Keep modifiers editable until export needs a bake.
- For flexible clothing build volume around the posed body. Give a hat a fitted crown, folded cuff and compressed contact edge. Orient knit along the weave. Model jacket baffles, thickness, closure, underarms and folds at the actual bend. Test raised arms and head turn. Place fibers only where close light can reveal them.
- For location realism isolate a small patch first. Set a real grain scale, wetness gradient, compression and footprints for sand. Give water a boundary, depth, wave scale, changing normals and shoreline foam. Test highlight travel and refraction at grazing angles. Move broad leaves before small tips. Compare against a real time reference.

## Surface recipes

UV unwrap with seams away from hero views. Compare checker size across related pieces. Reserve density for labels, faces and close hardware. Use correct color transforms for color art, non-color inputs for masks, normals, metallic, roughness and displacement. Verify normal orientation and displacement scale. Keep alpha edges clean and straight or premultiplied as the source requires.

| Surface | Construction | Common failure |
| --- | --- | --- |
| Painted metal | Dielectric paint over conductive substrate, distinct clear coat, restrained wear mask | Metallic slider applied to all paint |
| Brushed fittings | Directional grain with aligned tangent, roughness variation, strip reflections | Noise with no machining direction |
| Glass or visor | Thickness, correct interfaces, controlled reflection source and interior clearance | Black interior, doubled surfaces, unreadable eyes |
| Soft-touch polymer | Broad highlight, fine grain, radius catching rim light | Uniform mirror finish |
| Paper or label | Correct aspect, legible print, slight edge and accurate placement | Stretched logo, baked-in lighting |
| Fabric or skin | Directional structure, scale-aware sheen or scattering, compression at contact | Waxiness or noise masking form |

## Identity and packaging

Keep a manifest per variant with source image, exact visible title, palette by body region, exclusive accessories, attachment transforms, shared data and overrides. Verify source provenance separately from file hashes. A matching hash proves byte identity only. Preserve intentional pixel art with appropriate filtering. Protect thin lines at final distance.

Link invariant meshes. Duplicate any material, action, driver target or node group that must change independently. Explicitly exclude default-only accessories. Toggle variants together and separately. Change one color, pose and accessory to check for leakage. Rebind constraints and look targets after duplication.

Deliver a named asset collection with neutral transform, pivot markers, texture sources, editable modifiers, material swatches, socket notes and a contact sheet including back, profile, hero, macro and worst pose. Reopen the packed or relatively linked file from a different directory and check missing resources. Record unresolved guesses. High polygon count alone proves little.
