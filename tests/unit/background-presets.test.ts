import { describe, expect, it } from "vitest";
import { SOLID_SWATCHES, getSolidColorLabel } from "../../app/studio/background-presets";

describe("solid color labels", () => {
  it("shows the preset name for a selected swatch or matching recent color", () => {
    const sage = SOLID_SWATCHES.find((swatch) => swatch.name === "Sage")!;

    expect(getSolidColorLabel(sage.hex)).toBe("Sage");
    expect(getSolidColorLabel(sage.hex.toUpperCase())).toBe("Sage");
  });

  it("shows the hex value for a custom color and removes the previous preset name", () => {
    const slate = SOLID_SWATCHES[0];
    const presetLabel = getSolidColorLabel(slate.hex);
    expect(presetLabel).toBe("Slate");

    const customLabel = getSolidColorLabel("#A1B2C3");
    expect(customLabel).toBe("#a1b2c3");
    expect(customLabel).not.toContain(presetLabel);
  });
});
