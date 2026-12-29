export type KdpPaperType = "white" | "cream" | "standard_color" | "premium_color";

export interface KdpCoverInput {
  trimWidthIn: number;
  trimHeightIn: number;
  pageCount: number;
  paperType?: KdpPaperType;
  dpi?: number;
}

export interface KdpCoverResult {
  paperType: KdpPaperType;
  pageCount: number;
  trimWidthIn: number;
  trimHeightIn: number;
  bleedIn: number;
  spineWidthIn: number;
  spineWidthMm: number;
  fullWidthIn: number;
  fullHeightIn: number;
  fullWidthMm: number;
  fullHeightMm: number;
  dpi: number;
  fullWidthPx: number;
  fullHeightPx: number;
  spineWidthPx: number;
  spineTextAllowed: boolean;
}

export const KDP_PAPER_THICKNESS: Record<KdpPaperType, number>;
export function calculateKdpCover(options: KdpCoverInput): KdpCoverResult;
