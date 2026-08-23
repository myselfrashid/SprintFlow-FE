import { describe, expect, it } from "vitest";

import { getGreeting } from "./DashboardGreeting";

describe("dashboard greeting", () => {
  const timeZone = "Asia/Kolkata";

  it("uses the user's morning", () => {
    expect(getGreeting(new Date("2026-08-23T04:30:00.000Z"), timeZone)).toBe(
      "Good morning",
    );
  });

  it("uses the user's afternoon", () => {
    expect(getGreeting(new Date("2026-08-23T08:30:00.000Z"), timeZone)).toBe(
      "Good afternoon",
    );
  });

  it("uses the user's evening", () => {
    expect(getGreeting(new Date("2026-08-23T15:30:00.000Z"), timeZone)).toBe(
      "Good evening",
    );
  });
});
