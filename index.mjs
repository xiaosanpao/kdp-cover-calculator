import { readFileSync } from "node:fs";

export const KDP_SPECS = JSON.parse(
  readFileSync(new URL("./kdp-paper-specs.json", import.meta.url), "utf8")
);

export const KDP_PAPER_THICKNESS = KDP_SPECS.paperThicknessInchesPerPage;

/**
 * Calculate exact Amazon KDP paperback full-wrap cover dimensions, spine width,
 * bleed margins, and 300 DPI pixel canvas dimensions.
 *
 * @param {object} options
 * @param {number} options.trimWidthIn - Trim width in inches (e.g. 6 or 8.5)
 * @param {number} options.trimHeightIn - Trim height in inches (e.g. 9 or 11)
 * @param {number} options.pageCount - Total interior page count (24 to 828)
 * @param {"white"|"cream"|"standard_color"|"premium_color"} [options.paperType="white"]
 * @param {number} [options.dpi=300]
 */
export function calculateKdpCover({
  trimWidthIn,
  trimHeightIn,
  pageCount,
  paperType = "white",
  dpi = 300
}) {
  if (!(trimWidthIn > 0) || !(trimHeightIn > 0)) {
    throw new RangeError("trimWidthIn and trimHeightIn must be positive numbers.");
  }
  if (!Number.isInteger(pageCount) || pageCount < 24 || pageCount > 828) {
    throw new RangeError("pageCount must be an integer between 24 and 828.");
  }
  const thicknessPerPageIn = KDP_PAPER_THICKNESS[paperType];
  if (!thicknessPerPageIn) {
    throw new RangeError(
      `Unsupported paperType "${paperType}". Expected one of: ${Object.keys(KDP_PAPER_THICKNESS).join(", ")}.`
    );
  }

  const bleedIn = KDP_SPECS.bleedInchesPerOuterEdge;
  const spineWidthIn = Number((pageCount * thicknessPerPageIn).toFixed(4));
  const fullWidthIn = Number((2 * trimWidthIn + spineWidthIn + 2 * bleedIn).toFixed(4));
  const fullHeightIn = Number((trimHeightIn + 2 * bleedIn).toFixed(4));

  const mmPerInch = 25.4;
  return {
    paperType,
    pageCount,
    trimWidthIn,
    trimHeightIn,
    bleedIn,
    spineWidthIn,
    spineWidthMm: Number((spineWidthIn * mmPerInch).toFixed(2)),
    fullWidthIn,
    fullHeightIn,
    fullWidthMm: Number((fullWidthIn * mmPerInch).toFixed(2)),
    fullHeightMm: Number((fullHeightIn * mmPerInch).toFixed(2)),
    dpi,
    fullWidthPx: Math.round(fullWidthIn * dpi),
    fullHeightPx: Math.round(fullHeightIn * dpi),
    spineWidthPx: Math.round(spineWidthIn * dpi),
    spineTextAllowed: pageCount >= KDP_SPECS.minimumSpineTextPages
  };
}
