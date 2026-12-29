import assert from "node:assert/strict";
import { calculateKdpCover } from "./index.mjs";

// 6x9, 200 pages, white paper
const r1 = calculateKdpCover({ trimWidthIn: 6, trimHeightIn: 9, pageCount: 200, paperType: "white" });
assert.equal(r1.spineWidthIn, 0.4504);
assert.equal(r1.fullWidthIn, 12.7004);
assert.equal(r1.fullHeightIn, 9.25);
assert.equal(r1.fullWidthPx, 3810);
assert.equal(r1.fullHeightPx, 2775);
assert.equal(r1.spineTextAllowed, true);

// 8.5x11, 100 pages, white paper (coloring book)
const r2 = calculateKdpCover({ trimWidthIn: 8.5, trimHeightIn: 11, pageCount: 100, paperType: "white" });
assert.equal(r2.spineWidthIn, 0.2252);
assert.equal(r2.fullWidthIn, 17.4752);
assert.equal(r2.fullHeightIn, 11.25);
assert.equal(r2.fullWidthPx, 5243);
assert.equal(r2.fullHeightPx, 3375);

// 6x9, 300 pages, cream paper
const r3 = calculateKdpCover({ trimWidthIn: 6, trimHeightIn: 9, pageCount: 300, paperType: "cream" });
assert.equal(r3.spineWidthIn, 0.75);
assert.equal(r3.fullWidthIn, 13);
assert.equal(r3.fullWidthPx, 3900);

// Spine text cutoff (KDP requires more than 79 pages, i.e. 80+ pages)
const r4 = calculateKdpCover({ trimWidthIn: 8.5, trimHeightIn: 8.5, pageCount: 79, paperType: "white" });
assert.equal(r4.spineTextAllowed, false);
const r5 = calculateKdpCover({ trimWidthIn: 8.5, trimHeightIn: 8.5, pageCount: 80, paperType: "white" });
assert.equal(r5.spineTextAllowed, true);

console.log("kdp-cover-calculator: ALL TESTS PASSED");
