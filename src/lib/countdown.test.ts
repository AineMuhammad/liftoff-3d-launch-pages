import { describe, expect, it } from "vitest";
import { formatClock, getCountdown } from "./countdown";

const target = new Date("2027-03-18T16:00:00Z");

describe("getCountdown", () => {
  it("splits the remaining time into days, hours, minutes and seconds", () => {
    expect(getCountdown(target, new Date("2027-03-16T13:57:30Z"))).toEqual({ status: "upcoming", parts: { days: 2, hours: 2, minutes: 2, seconds: 30 } });
  });

  it("rounds partial seconds down", () => {
    expect(getCountdown(target, new Date("2027-03-18T15:59:59.400Z"))).toEqual({ status: "upcoming", parts: { days: 0, hours: 0, minutes: 0, seconds: 0 } });
  });

  it("is live at and after the start time", () => {
    expect(getCountdown(target, target)).toEqual({ status: "live" });
    expect(getCountdown(target, new Date("2028-01-01T00:00:00Z"))).toEqual({ status: "live" });
  });

  it("treats an invalid date as live rather than showing NaN", () => {
    expect(getCountdown(new Date("not a date"), new Date())).toEqual({ status: "live" });
  });
});

describe("formatClock", () => {
  it("pads each unit to two digits", () => {
    expect(formatClock({ days: 3, hours: 4, minutes: 5, seconds: 6 })).toBe("03:04:05:06");
  });

  it("lets days grow past two digits", () => {
    expect(formatClock({ days: 128, hours: 0, minutes: 0, seconds: 0 })).toBe("128:00:00:00");
  });
});
