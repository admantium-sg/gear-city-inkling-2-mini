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
