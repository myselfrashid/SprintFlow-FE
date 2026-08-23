import { describe, expect, it } from "vitest";

import { formatDueDate, formatTimestampDate } from "@/src/features/issues/utils/issueDisplay";

import {
  dateInputToUtcISOString,
  normalizeUtcISOString,
  utcISOStringToDateInput,
} from "./utcDate";

describe("UTC date helpers", () => {
  it("stores a date input as midnight UTC", () => {
    expect(dateInputToUtcISOString("2026-08-21")).toBe("2026-08-21T00:00:00.000Z");
  });

  it("rejects impossible calendar dates", () => {
    expect(dateInputToUtcISOString("2026-02-30")).toBeUndefined();
  });

  it("normalizes timestamp offsets to UTC", () => {
    expect(normalizeUtcISOString("2026-08-21T05:30:00+05:30")).toBe(
      "2026-08-21T00:00:00.000Z",
    );
  });

  it("round-trips UTC values for a date input", () => {
    expect(utcISOStringToDateInput("2026-08-21T00:00:00.000Z")).toBe("2026-08-21");
  });

  it("formats date-only values without a timezone shift", () => {
    expect(formatDueDate("2026-08-21T00:00:00.000Z")).toBe("Aug 21, 2026");
  });

  it("formats timestamps in the user's timezone", () => {
    expect(formatTimestampDate("2026-08-21T20:00:00.000Z", "Asia/Kolkata")).toBe(
      "Aug 22, 2026",
    );
  });
});
