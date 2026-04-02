# One Font Size Formula for Every Screen Format

**A single CSS declaration that scales typography from a 468×60 display banner to a 1080×1920 vertical story to an Ultra HD 8K narrowcasting screen — no JavaScript, no breakpoints, one formula.**

![CSS](https://img.shields.io/badge/CSS-Container_Queries-blue)
![No JS](https://img.shields.io/badge/No_JavaScript-required-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## The Problem

You design a headline for a 1080×1920 vertical story. It looks perfect. Now the same creative needs to render on:

- A **468×60 display banner** — extremely wide and short
- A **300×250 medium rectangle** — almost square
- A **dashboard widget** — size unknown, user-resizable
- A **7680×4320 Ultra HD 8K narrowcasting screen** — digital signage in a store
- A **13000×19000 printed billboard** — massive format

Traditional approaches fall apart:

- **Fixed `px` sizes** — too small on large screens, too big on small ones
- **Viewport units (`vw`, `vmin`)** — track the browser window, not the container the text actually lives in
- **Media queries / breakpoints** — require a rule for every format, and don't help when the container is resizable
- **`cqi` (inline size)** — only follows one axis, so a wide-and-short banner gets oversized text that overflows vertically

What we need is a **relative font unit that works across all container dimensions and aspect ratios**, with:

- No upper cap — an 8K screen or billboard should just work
- A minimum floor for readability on small containers
- A single formula that handles every aspect ratio

## The Solution

```css
.container {
  container-type: size;
}

.title {
  font-size: max(12px, 8cqmin);
}
```

That's it. Two declarations.

### How it works

| Unit | Meaning |
|------|---------|
| `cqw` | 1% of container **width** |
| `cqh` | 1% of container **height** |
| `cqi` | 1% of container **inline size** |
| `cqb` | 1% of container **block size** |
| `cqmin` | 1% of the **smaller** of inline/block |
| `cqmax` | 1% of the **larger** of inline/block |

**`cqmin`** is the key unit. It picks the container's smallest dimension as the reference, so text never overflows regardless of aspect ratio:

- **468×60 display banner** → `cqmin` resolves against the 60px height (the limiter) → font stays proportional to the small side
- **1080×1920 vertical story** → `cqmin` resolves against the 1080px width → font grows proportionally
- **7680×4320 Ultra HD 8K screen** → `cqmin` resolves against 4320px → large, readable signage text
- **13000×19000 printed billboard** → `cqmin` resolves against 13000px → font scales up massively

**`max(12px, ...)`** sets a readable floor. No upper cap needed — the font just keeps scaling with the container.

### Why not `cqi`?

`cqi` tracks only the inline axis (usually width in horizontal writing modes). A very wide but very short container would produce oversized text that overflows vertically. `cqmin` avoids this by always using the constraining dimension.

## Formula Reference

| Use case | Formula |
|----------|---------|
| Display headline | `font-size: max(12px, 8cqmin)` |
| Body text | `font-size: max(10px, 3.5cqmin)` |
| Small labels | `font-size: max(8px, 2.5cqmin)` |
| Spacing / padding | `padding: 3cqmin` |
| Gaps | `gap: 2cqmin` |

Adjust the multiplier to taste. Higher = larger text relative to the container.

### Vanilla CSS

```css
.container {
  container-type: size;
}

.container .title {
  font-size: max(12px, 8cqmin);
  line-height: 0.9;
  letter-spacing: -0.02em;
}

.container .body {
  font-size: max(10px, 3.5cqmin);
  line-height: 1.3;
}
```

### Tailwind CSS

```html
<div style="container-type: size">
  <h1 class="text-[max(12px,8cqmin)] leading-[0.9] tracking-tight">
    Title
  </h1>
  <p class="text-[max(10px,3.5cqmin)] leading-[1.3]">
    Body text
  </p>
</div>
```

> **Note:** `container-type: size` requires both width and height to be known. The container must have explicit or inherited dimensions. Tailwind's arbitrary value syntax `text-[max(12px,8cqmin)]` passes the CSS `max()` function directly.

## Important: `container-type: size` vs `inline-size`

You **must** use `container-type: size` (not `inline-size`) for `cqmin` to work. The `size` value makes both width and height available to container query units. With `inline-size`, only the inline dimension is queryable — `cqmin` and `cqb` won't resolve correctly.

## Interactive Demo

This repository includes a live demo built with Next.js, Tailwind CSS, and shadcn/ui resizable panels. Each panel is an independent CSS container — drag the handles to simulate different screen formats and see the formula adapt in real time. Shrink a panel to banner proportions, stretch it to story format, or make it large to simulate a narrowcasting display.

### Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Browser Support

CSS Container Queries and container query length units (`cqmin`, `cqw`, `cqh`, etc.) are supported in all modern browsers:

- Chrome 105+
- Firefox 110+
- Safari 16+
- Edge 105+

See [Can I Use: CSS Container Query Units](https://caniuse.com/css-container-query-units).

## Further Reading

- [MDN: CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
- [MDN: Container Query Length Units](https://developer.mozilla.org/en-US/docs/Web/CSS/length#container_query_length_units)
- [CSS Containment Spec](https://www.w3.org/TR/css-contain-3/)

## License

MIT
