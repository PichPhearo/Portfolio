# Lagging Issues — Deployment vs Localhost

A summary of performance issues that cause lag on deployment but not on localhost (where assets are cached from previous visits).

---

## 1. Runtime CDN Font Fetch in 3D Scene

**File:** `client/components/Character.tsx:141`

```js
font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
```

The `.woff` font file is fetched live from Google's CDN at runtime on every cold load. On localhost the browser caches it after the first visit. On deployment (fresh user), this network round-trip stalls the WebGL render loop while Three.js waits for the font to download.

**Fix:** Download the font file and serve it locally from `/public/fonts/`.

---

## 2. 16 Simultaneous `simpleicons.org` CDN Hits on Load

**Files:** `client/components/FloatingLogo.tsx`, `client/components/HardSkillCard.tsx`

- `FloatingLogo.tsx` fires **7 fetches** (one per floating logo)
- `HardSkillCard.tsx` fires **9 fetches** (one per skill card)

All 16 hit `cdn.simpleicons.org` at the same moment the page loads. Localhost has these cached. On a cold deployment load, the browser saturates its parallel connection pool and the 3D frame loop stutters while waiting for responses.

**Fix:** Download the SVG icons and serve them locally from `/public/icons/`, or inline them as React components.

---

## 3. Remote HDR Environment Map Fetch

**File:** `client/components/Experience.tsx:221`

```js
<Environment preset="city" />
```

Drei downloads a ~500KB HDR environment map from its own remote CDN to set up scene lighting. On localhost this is cached. On deployment it is a blocking network request that delays scene lighting and causes a visible visual pop.

**Fix:** Self-host the HDR file under `/public/` and use `<Environment files="/city.hdr" />`, or replace with static point/ambient lights.

---

## 4. High DPR + Antialiasing on the Canvas

**File:** `client/components/Scene.tsx:16`

```js
gl={{ antialias: true }}
dpr={[1, 2]}
```

On a Retina/HiDPI screen, `dpr={[1, 2]}` sets the pixel ratio to 2 — every WebGL pixel is rendered at **4× the GPU cost**. Combined with `antialias: true` (MSAA), this is very expensive. Localhost dev machines are often non-Retina or have a warmer GPU.

**Fix:** Cap the DPR to `dpr={[1, 1.5]}` to reduce the worst-case Retina overhead.

---

## 5. `MeshDistortMaterial` on Multiple Objects Running Every Frame

**Files:** `client/components/Experience.tsx`, `client/components/SpaceElements.tsx`, `client/components/Character.tsx`

`MeshDistortMaterial` is used on:
- The ground plane (`distort=0.4, speed=2`)
- The Character body (`distort=0.1`)
- Every `Planet` component (`distort=0.2`)

Each instance runs a vertex shader displacement every single frame. On a low-end deployment device (mobile, integrated GPU) the cost of multiple simultaneous distort materials adds up and drops the frame rate noticeably.

**Fix:** Replace ground and planet `MeshDistortMaterial` with standard `meshStandardMaterial`. Keep it only on the character body where it has the most visual impact.

---

## 6. `setState` Called Inside `useFrame`

**File:** `client/components/OrbitalAnimation.tsx:53`

```js
// Inside useFrame — triggers React re-render at 60fps
setPhase("merging")
setPhase("merged")
setPhase("blooming")
setPhase("orbiting")
```

Calling React `setState` from inside the render loop triggers component re-renders every time a phase transitions. The `animState` ref limits the frequency, but the re-renders still fire in bursts during the animation intro sequence, causing jank right when the page first loads.

**Fix:** Use the ref (`animState.current.phase`) exclusively inside `useFrame` and only call `setPhase` outside the loop (e.g. via a `useEffect` watching `animState.current.phase`) if the JSX truly needs to react to it. For the orbit lines specifically, consider keeping them always rendered at low opacity rather than conditionally mounting/unmounting on phase change.

---

## Priority Order

| # | Issue | Impact | Effort |
|---|-------|--------|--------|
| 1 | Remote `.woff` font in Three.js `Text` | High — stalls WebGL | Low |
| 2 | 16 CDN icon fetches on load | High — network saturation | Medium |
| 3 | Remote HDR environment map | High — blocks lighting | Low |
| 4 | `dpr={[1,2]}` + antialias | High on Retina devices | Low (one-line fix) |
| 5 | Multiple `MeshDistortMaterial` | Medium — constant GPU cost | Medium |
| 6 | `setState` inside `useFrame` | Medium — burst re-renders on load | Medium |
