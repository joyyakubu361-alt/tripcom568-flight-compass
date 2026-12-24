import { describe, expect, it } from "vitest";

import { findDemoTrip, isValidDemoTrackingNumber } from "@/lib/flight-tracking";

describe("demo flight tracking numbers", () => {
  it.each(["H72389859327", "890685545HD4", "GH4370868457", "fh3948598014", "QJ4260158457"])(
    "accepts the supplied tracking number %s",
    (trackingNumber) => {
      expect(isValidDemoTrackingNumber(trackingNumber)).toBe(true);
    },
  );

  it("rejects an unrelated tracking number", () => {
    expect(isValidDemoTrackingNumber("not-a-flight-number")).toBe(false);
  });

  it("matches the new ticket to Kinta Cox", () => {
    expect(findDemoTrip("890685545HD4")?.traveler).toBe("Kinta Cox");
  });

  it("accepts case differences and surrounding whitespace", () => {
    expect(isValidDemoTrackingNumber(" 890685545hd4 ")).toBe(true);
  });
});