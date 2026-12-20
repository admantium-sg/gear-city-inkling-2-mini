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

## Components — concrete
- People: capsules with a head sphere + tiny legs, ~1.2 units tall; loiter
  near edges, slowly walk along gear tops, some ride the lifts. Bobbing synced
  to ground following.
- Vehicles: box-ish car (body + cabin + 4 wheels) and a small bus; drive along
  a given gear's top surface in the direction of rotation; wheels steer/roll.
- Shops: box building + awning + emissive sign plane + window strips; on the
  base ring tops and on the lifts.
- Nightlife: neon "CLUB" marquee on the central tower, neon shop signs,
  lamp posts on the base, light beams at night.

## Layout map (concrete numbers)
- Base ring plane y=0: center hub gear r=2 (N=16), 6 road gears r=3.5
  (N=28) at compass points (except overlapping the tower), meshing with hub.
- Tower at center: 3 gears (r=1.6, r=1.3, r=1.0) stacked at y=0.8/1.6/2.4,
  meshing with each other, carrying the club on top at y≈3.4.
- Lifts: 2 lift platforms each carrying a shop, driven by a pinion meshing
  with a vertical rack on the tower's side; height oscillates ±1.5.
- Vehicles: 3 cars + 1 bus on base gears. People: 8 scattered.

## File plan (incremental)
- `index.html`: shell, inlined three.js import map, styles, HUD.
- `index.html` app module: gear factory, sky, lights, day/night, city build,
  animation loop, controls.
- Keep everything in ONE index.html; build step is manual copy/inline of
  three.module.min.js.

## New Features

Twenty more features that would make Gear City even more exciting. Each is
implemented in its own PR, one at a time.

1. ✅ **Drifting clouds** — low-poly cloud puffs drifting slowly across the sky,
   tinted by the time of day.
2. ✅ **Flocks of birds** — a small flock of birds flying across the sky, wings
   flapping.
3. ✅ **Shooting star** — a rare, quick streak across the night sky.
4. ✅ **Fireworks** — colorful bursts above the city at night.
5. ✅ **Rising balloons** — colorful balloons floating up and drifting.
6. ✅ **Disco ball** — a mirror-ball on the club with rotating light beams at
   night.
7. ✅ **Tower searchlight** — two sweeping beams from the tower mast at night.
8. ✅ **Car headlights** — additive light cones at the front of every vehicle at
   night.
9. ✅ **Lamp flicker** — street lamps flicker occasionally.
10. ✅ **Chimney smoke** — a plume of smoke rising from the club chimney.
11. ✅ **Waving shop flags** — small flags fluttering on every shop.
12. ✅ **Lift LED chase lights** — dots chasing around the lift platform edges.
13. ✅ **Blinking beacons** — aviation beacons blinking on the tower and lifts.
14. ✅ **"GEAR CITY" neon sign** — a lit neon sign on the tower, visible at night.
15. ✅ **FPS counter** — a small live FPS readout in the HUD.
16. ✅ **Camera reset** — a button to snap the camera back to the default view.
17. ✅ **Ambient audio** — a toggle for a low gear rumble with occasional chimes.
18. ✅ **Window flicker** — shop windows flicker randomly at night.
19. ✅ **Moon craters** — cratered surface detail on the moon.
20. ✅ **Twinkling stars** — star opacity/size gently pulsing at night.
