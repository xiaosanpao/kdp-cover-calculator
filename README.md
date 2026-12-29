# Amazon KDP Cover & Spine Width Calculator (300 DPI)

Zero-dependency JavaScript library, CLI, and JSON specification table for calculating exact **Amazon KDP paperback full-wrap cover dimensions, spine width (white, cream, standard color, premium color), 0.125" outer bleed, and 300 DPI pixel canvas sizes**.

**Quick Formula:** `Full Cover Width = (2 × Trim Width) + (Page Count × Paper Thickness) + 0.25"` · `Full Cover Height = Trim Height + 0.25"` · Multiply inches by `300` for print-ready 300 DPI pixels. KDP permits spine text only when `Page Count > 79` (`80+` pages).

- **Interactive Web Calculator (No Sign-Up):** [getaibooks.com/tools/kdp-cover-calculator](https://getaibooks.com/tools/kdp-cover-calculator)
- **Amazon KDP Glossary & Formatting Reference:** [getaibooks.com/glossary/amazon-kdp](https://getaibooks.com/glossary/amazon-kdp)
- **Machine-Readable Spec File:** [`kdp-paper-specs.json`](./kdp-paper-specs.json)

---

## 1. Amazon KDP Paper Thickness Multipliers (Per Page)

| Paper Stock (`paperType`) | Thickness (Inches / Page) | Thickness (mm / Page) | Spine Width @ 200 Pages | Spine Width @ 300 Pages |
| :--- | :---: | :---: | :---: | :---: |
| **White Paper** (`white`) | `0.002252"` | `0.0572 mm` | `0.4504"` (`135 px`) | `0.6756"` (`203 px`) |
| **Cream Paper** (`cream`) | `0.002500"` | `0.0635 mm` | `0.5000"` (`150 px`) | `0.7500"` (`225 px`) |
| **Standard Color** (`standard_color`) | `0.002252"` | `0.0572 mm` | `0.4504"` (`135 px`) | `0.6756"` (`203 px`) |
| **Premium Color** (`premium_color`) | `0.002347"` | `0.0596 mm` | `0.4694"` (`141 px`) | `0.7041"` (`211 px`) |

> **Important:** Switching a 300-page `6" × 9"` paperback from **White** (`0.6756"` spine) to **Cream** (`0.7500"` spine) changes the full cover width from `12.9256"` (`3878 px`) to `13.0000"` (`3900 px`). Always re-export the cover PDF after changing paper type or page count.

---

## 2. Ready-to-Use 6" × 9" Paperback 300 DPI Cover Size Table

| Pages | Paper Stock | Spine Width (in) | Full Wrap Width (in) | Full Wrap Height (in) | 300 DPI Canvas (px) | Spine Text Allowed? |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 100 | White | `0.2252"` | `12.4752"` | `9.25"` | `3743 × 2775 px` | Yes (`> 79`) |
| 100 | Cream | `0.2500"` | `12.5000"` | `9.25"` | `3750 × 2775 px` | Yes (`> 79`) |
| 200 | White | `0.4504"` | `12.7004"` | `9.25"` | `3810 × 2775 px` | Yes (`> 79`) |
| 200 | Cream | `0.5000"` | `12.7500"` | `9.25"` | `3825 × 2775 px` | Yes (`> 79`) |
| 300 | White | `0.6756"` | `12.9256"` | `9.25"` | `3878 × 2775 px` | Yes (`> 79`) |
| 300 | Cream | `0.7500"` | `13.0000"` | `9.25"` | `3900 × 2775 px` | Yes (`> 79`) |
| 400 | White | `0.9008"` | `13.1508"` | `9.25"` | `3945 × 2775 px` | Yes (`> 79`) |
| 500 | White | `1.1260"` | `13.3760"` | `9.25"` | `4013 × 2775 px` | Yes (`> 79`) |

---

## 3. Ready-to-Use 8.5" × 11" & 8.5" × 8.5" Coloring Book 300 DPI Table

| Trim Size | Pages | Paper Stock | Spine Width (in) | Full Wrap (in) | 300 DPI Canvas (px) | Spine Text Allowed? |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: |
| `8.5" × 8.5"` | 60 | White | `0.1351"` | `17.3851" × 8.75"` | `5216 × 2625 px` | **No** (`≤ 79`) |
| `8.5" × 8.5"` | 100 | White | `0.2252"` | `17.4752" × 8.75"` | `5243 × 2625 px` | Yes (`> 79`) |
| `8.5" × 11"` | 64 | White | `0.1441"` | `17.3941" × 11.25"` | `5218 × 3375 px` | **No** (`≤ 79`) |
| `8.5" × 11"` | 100 | White | `0.2252"` | `17.4752" × 11.25"` | `5243 × 3375 px` | Yes (`> 79`) |
| `8.5" × 11"` | 120 | White | `0.2702"` | `17.5202" × 11.25"` | `5256 × 3375 px` | Yes (`> 79`) |

---

## Quick Start (JavaScript / CLI)

```js
import { calculateKdpCover } from "./index.mjs";

const cover = calculateKdpCover({
  trimWidthIn: 8.5,
  trimHeightIn: 11,
  pageCount: 100,
  paperType: "white"
});

console.log(cover);
// => { spineWidthIn: 0.2252, fullWidthPx: 5243, fullHeightPx: 3375, spineTextAllowed: true, ... }
```

CLI usage:

```bash
node cli.mjs --width 6 --height 9 --pages 300 --paper cream
```

Run tests:

```bash
npm test
```

## License

MIT — confirm final trim/bleed specs in Amazon KDP Print Previewer before publishing.
