# Layout system (homepage parallax sections)

Every section is a fixed-shape canvas based on the Figma design width of **1440px**. Everything inside is positioned and sized in percentages (or `cqw`) of that canvas, so the scene scales like a single picture at any screen width.

## 1. The canvas

```tsx
<div
  data-bg-section="blue"
  className="relative aspect-[1440/1024] w-full overflow-hidden @container"
>
  ...
</div>
```

- Width is always 1440. Height is that section's own Figma frame height (1024 for most sections, 200 for the light-blue strip).
- Use the same height in `aspect-[1440/<height>]` and when dividing vertical values.
- `@container` enables `cqw` units for text.
- `overflow-hidden` clips bleeding layers; use `overflow-visible` only if something must spill out (e.g. clouds that travel into the next section).

## 2. Positions (percent of the canvas)

| Value | Formula |
|---|---|
| `left`, `right` | px / 1440 x 100 |
| `top`, `bottom` | px / section frame height x 100 |

Examples (1440x1024 frame): `top-60` (240px) -> `top-[23.44%]`, `-left-75` (-300px) -> `-left-[20.83%]`.

Get px values from Figma's X, Y, W, H. Measure Y from the section's own top edge (subtract the section's Y in the page frame). If there are no numbers, export the frame, overlay it at 50% opacity and nudge each element until it lines up.

`bottom` is measured from the section's bottom edge to the element's bottom edge.

## 3. Image sizes

Every image needs a width, otherwise it stays at natural pixel size and drifts.

```
width % = natural width / 1440 x 100
```

- Read natural width from the SVG header (`width="..."`) or `sips -g pixelWidth file.png`.
- Full-bleed layers: `w-full`.
- Wider than the frame: `w-[111.11%] max-w-none` plus a negative offset or `left-1/2 -translate-x-1/2`. `max-w-none` is needed because Tailwind preflight caps images at 100%.
- `<Parallax>` wrappers: put the width on the `<Parallax>` element and `w-full` on the `<img>` inside.
- Small overscan or animated zoom: `scale-*` with `origin-*` (doesn't affect layout).
- Photos/backgrounds that must fill a box: wrapper with `overflow-hidden` and `<img className="size-full object-cover object-bottom">`.

## 4. Grouped elements (wrapper div)

Percentages on a child are relative to its parent. Two ways to handle a group:

1. **Wrapper the size of the section** (`absolute top-[..%] right-[..%] w-full h-full`): children use the same formulas as above (1440 / frame height). Simple, but the group can't be sized independently.
2. **Wrapper with its own size** (e.g. `w-[40%] aspect-[W/H]`): divide children's offsets and widths by the wrapper's width and height instead. Better when the group is moved or animated as a unit.

## 5. Text

Use `cqw` (1% of the container width):

```
cqw = px / 1440 x 100
```

e.g. 40px -> `2.78cqw`. Apply to font size, line height, gaps, max-widths and border radii. If a block used `scale-75`, bake the factor into the sizes instead of keeping the transform. Don't use `clamp()`, `rem` or breakpoints for text inside the scene.

## 6. GSAP offsets

```ts
const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

gsap.fromTo(ref.current, { y: px(-700) }, {
  y: 0,
  scrollTrigger: { /* ... */ invalidateOnRefresh: true },
});
```

- Wrap every pixel offset in `px()`; scale values stay unitless.
- Add `invalidateOnRefresh: true` so values recompute on resize.

## 7. Heavy fixed-px components

For large Figma exports (e.g. `JourneyCardsCompleted`), don't rewrite every value. Scale the whole block with the `useDesignZoom` hook:

```
zoom = viewport width / 1440 x BASE_ZOOM
```

Tune `BASE_ZOOM` (currently 0.75) for the size at exactly 1440px. `zoom` keeps layout height in sync (unlike `transform`). Needs Firefox 126+.

## 8. No width limit

Don't cap the sections with `max-w-*`. The canvas always spans the full viewport width and scales with it, so nothing leaves empty bands on wide screens. It also keeps `px()` (which uses `window.innerWidth`) in sync with the layout.

## 9. Avoid

- `max-w-*` on a section canvas.
- `rem`, raw `vh`, `h-screen` and Tailwind breakpoints for scene layout.
- `clamp()` on text inside the scene.
- Images without a width.
- Dividing vertical values by the wrong frame height.

## 10. Checklist for a new section

1. Find the Figma frame height H.
2. Create the canvas: `aspect-[1440/H] w-full @container`.
3. For each layer: `left/right` = px/1440, `top/bottom` = px/H, `width` = natural width/1440.
4. Convert text sizes to `cqw`.
5. Wrap GSAP pixel offsets in `px()` with `invalidateOnRefresh`.
6. Check at 1440, ~1920 and ~1100 wide.

## Known limitations

- Desktop only. Below roughly 768px the 1440 canvas becomes too small to read; plan a separate mobile layout (e.g. a 390-wide canvas shown at a breakpoint).
- Fixed-pixel buttons (`CustomButton`) don't scale with the canvas.
- Hero height comes from the video's natural aspect ratio, not a design frame.