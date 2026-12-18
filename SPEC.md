# Gear City — Spec

A photorealistic, single-file, self-contained HTML app (Three.js) of "Gear City":
a city made entirely of multiple layers of interlocking gears.

## Goals

- One self-contained `index.html` — no external assets or dependencies
  (three.js inlined via an import map, geometry generated procedurally).
- Photorealistic feel: PBR materials, shadows, fog, warm and cool lighting,
  a sky that reacts to a day/night cycle.
- Layered gear city: large layers of gears at different heights, sizes,
  speeds, and materials. Interlocking gears drive lateral and vertical motion.
- People, vehicles, nightlife and shops as key components.
- A continuous day/night cycle.

## Architecture (design)

### 1. Gear builder
A procedural gear factory: `THREE.Shape` with tooth profile (trapezoid-ish
trees) + extrusion, plus a hub ring and spokes cut out (via holes). All gears
are built with the same factory at different radii/teeth/thickness so the
city looks like one consistent machine.

### 2. Motion model
- Gears mesh where their teeth interleave: for meshing gears,
  `ω_a * r_a = -ω_b * r_b`, and the angular phase is locked so teeth fit.
- Gears rest at different heights (vertical layers) — same axis or offset.
- "Lateral and vertical motion":
  - Lateral — vehicles drive along the top surface of a gear (wheels follow
    the curved top edge), like a rotating "road".
  - Vertical — shops/people sit on small "lift" gears that rise and fall,
    or riders on the edge of a large gear get vertical bobbing + lateral
    traversal as they rotate.
- Vertical layers: a base layer (big road gears), a mid layer (shop ring),
  a top layer (tower gears). They rotate at different speeds, most-inner-fastest.

### 3. City components
- People: tiny capsule-ish figures with heads walking/loitering on gear tops.
- Vehicles: small cars and night buses driving along gear-top roads; wheels
  follow the curved surface.
- Shops: small box buildings with awnings, emissive signage, on mid- and top-layer gears.
- Nightlife: neon signs (emissive planes with bloom-ish glow via sprite),
  street lamps, string lights, a "club" building with a glowing marquee.

### 4. Day/night cycle
- A `timeOfDay` parameter (0–1) driving sun elevation/azimuth, sky colors
  (day blue → dusk orange → night dark blue), moon visibility, stars.
- Directional light = sun (warmest at dawn/dusk, dim at night). At night a
  moonlight directional light takes over.
- Emissive intensity of windows, lanterns, neon scales up as night falls.
- Clock display (HUD) with the current time and a speed control.

### 5. Camera & controls
- OrbitControls (inlined) around the city center, gentle auto-rotate.
- HUD: clock, time speed control, raycast hover info? (maybe simple tooltip)
- Keep it single-file; no build step.

## Verification
- Open `index.html` in a browser; city renders and animates, day/night cycle
  progresses, vehicles/people/shops visible, night lights turn on.
- No console errors.

## Meshing rules (detail)
- Gear profile: module-like tooth size, tooth height ~0.18 * pitch radius.
- Meshing: two gears with pitch radii r_a and r_b; distance = r_a + r_b;
  ω_b = -ω_a * r_a / r_b. Phase: teeth aligned at the contact point.
- Teeth count N = round(2 * PI * r / module); r = N * module / (2*PI).
- Track "driver" gears with known ω; compute every meshing gear's ω from
  meshing constraints. Speed sign flips across each mesh.

## City layout (concrete plan)
- Layer A — base ring: 7 large road gears (r 3–5, module ~0.5) in one plane
  (y≈0) around a central hub gear, all meshing with the hub. Vehicles drive
  along the flat tops — lateral motion from the meshing gear train.
- Layer B — vertical lift gears (the "vertical motion" mechanic): each lift
  is a small pinion (r ~0.8) meshing with a straight rack rail (a toothed
  horizontal bar). Rotation of the pinion drives the rack laterally or the
  lift vertically. To keep the geometry clean: pinions sit at the base and
  drive a vertical rack alongside the central tower, carrying shop platforms
  up and down — rotation → vertical translation.
- Layer C — central tower: a stack of 3–4 gears (different sizes, pitched
  angles) at the middle of the ring, rotating at different speeds (meshing
  with the base ring) with the club/nightlife on top, plus the shop ring.

## Component placement
- Vehicles: drive on Layer A top surfaces, wheels follow radius profile.
- People: loiter/walk along Layer B lift gears and down the center axis.
- Shops: 5–7 small boxes with awnings on Layer A gear tops + Layer B lifts.
- Nightlife: neon club sign on the central tower, string lights on shops,
  street lamps on the base layer, dancing "disco" light beams at night.

## Day/night implementation
- Sky: gradient shader dome or large sphere with color lerp (zenith/horizon),
  plus a procedural sun/moon sprite.
- Sun: `THREE.DirectionalLight`, shadow casting (1024 map). At night swap to
  moonlight (bluish, lower intensity).
- Stars: points on a sphere, opacity ramps in at night.
- Window/shop/lamp emissive materials: `emissiveIntensity` driven by
  `nightFactor` (0 at noon, 1 at midnight) — smoothstep over the transition.
- Neon signs: additive emissive planes + a subtle point light; visible
  mostly at night.

## Performance budget
- Target 60fps on a mid-range GPU; keep draw calls < ~300, geometries shared,
  no post-processing beyond fog + tone mapping (ACESFilmic).
