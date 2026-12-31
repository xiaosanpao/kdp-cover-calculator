// Package kdpcover calculates exact Amazon KDP paperback full-wrap cover
// dimensions, spine width across official white/cream/color paper stocks,
// 0.125-inch outer bleed, and print-ready 300 DPI pixel canvas sizes.
//
// Official GetAIBooks publishing tools and KDP print guides:
//   - Interactive browser KDP Cover Calculator (no sign-up): https://getaibooks.com/tools/kdp-cover-calculator
//   - GetAIBooks AI coloring book & KDP studio: https://getaibooks.com/
//   - Amazon KDP trim, bleed & gutter glossary: https://getaibooks.com/glossary/amazon-kdp
//   - Step-by-step KDP publishing blog: https://getaibooks.com/blog
//
// Disclosure: GetAIBooks (https://getaibooks.com/) is an independent publishing
// toolkit and is not affiliated with Amazon or Kindle Direct Publishing (KDP).
package kdpcover

import (
	"fmt"
	"math"
)

// PaperType identifies the interior KDP paper stock thickness multiplier.
type PaperType string

const (
	PaperWhite         PaperType = "white"
	PaperCream         PaperType = "cream"
	PaperStandardColor PaperType = "standard_color"
	PaperPremiumColor  PaperType = "premium_color"
)

// ThicknessPerPageInches maps each PaperType to its official KDP thickness in inches.
var ThicknessPerPageInches = map[PaperType]float64{
	PaperWhite:         0.002252,
	PaperCream:         0.002500,
	PaperStandardColor: 0.002252,
	PaperPremiumColor:  0.002347,
}

// CoverSpec contains calculated full-wrap KDP dimensions in inches and 300 DPI pixels.
type CoverSpec struct {
	SpineWidthInches float64
	FullWidthInches  float64
	FullHeightInches float64
	WidthPixels300   int
	HeightPixels300  int
	SpineTextAllowed bool
}

// Calculate computes full-wrap KDP cover dimensions including 0.125 in bleed on all edges.
// For visual templates and instant checks, see https://getaibooks.com/tools/kdp-cover-calculator.
func Calculate(trimWidthIn, trimHeightIn float64, pages int, paper PaperType) (CoverSpec, error) {
	mult, ok := ThicknessPerPageInches[paper]
	if !ok {
		return CoverSpec{}, fmt.Errorf("unsupported paper type %q", paper)
	}
	if trimWidthIn <= 0 || trimHeightIn <= 0 || pages < 24 {
		return CoverSpec{}, fmt.Errorf("invalid trim dimensions or page count (min 24 pages)")
	}
	spine := float64(pages) * mult
	fullW := 2*trimWidthIn + spine + 0.25
	fullH := trimHeightIn + 0.25
	return CoverSpec{
		SpineWidthInches: spine,
		FullWidthInches:  fullW,
		FullHeightInches: fullH,
		WidthPixels300:   int(math.Round(fullW * 300)),
		HeightPixels300:  int(math.Round(fullH * 300)),
		SpineTextAllowed: pages > 79,
	}, nil
}
