import { describe, expect, test } from "bun:test";
import { DEFAULT_FORMAT, addDays, daysBetween, formatDateTime, parseISODate, toISODate } from "@/lib/datetime";

describe("formatDateTime", () => {
  test("returns empty string for empty input", () => {
    expect(formatDateTime("", "DD MMM YYYY")).toBe("");
    expect(formatDateTime("", DEFAULT_FORMAT.datetime.th)).toBe("");
  });

  test("formats Thai date and datetime in Buddhist Era (พ.ศ.)", () => {
    expect(formatDateTime("2026-12-25", DEFAULT_FORMAT.date.th)).toBe("25/12/2569");
    expect(formatDateTime("2026-12-25T14:30", DEFAULT_FORMAT.datetime.th)).toBe("25/12/2569 14:30");
    expect(formatDateTime("2000-01-05", "วว/ดด/ปปปป")).toBe("05/01/2543");
  });

  test("formats Thai and standard time strings", () => {
    expect(formatDateTime("09:05", DEFAULT_FORMAT.time.th)).toBe("09:05");
    expect(formatDateTime("18:30", DEFAULT_FORMAT.time.en)).toBe("18:30");
    expect(formatDateTime("18:30", DEFAULT_FORMAT.time.zh)).toBe("18:30");
  });

  test("formats English and Chinese dates and datetimes", () => {
    expect(formatDateTime("2026-01-09", DEFAULT_FORMAT.date.en)).toBe("09 Jan 2026");
    expect(formatDateTime("2026-12-25T08:15", DEFAULT_FORMAT.datetime.en)).toBe("25 Dec 2026 08:15");
    expect(formatDateTime("2026-12-25", DEFAULT_FORMAT.date.zh)).toBe("2026-12-25");
    expect(formatDateTime("2026-12-25T19:45", DEFAULT_FORMAT.datetime.zh)).toBe("2026-12-25 19:45");
  });

  test("supports mixed custom format tokens", () => {
    expect(formatDateTime("2026-05-03T07:20", "DD/MM/YYYY HH:mm")).toBe("03/05/2026 07:20");
    expect(formatDateTime("2026-05-03T07:20", "ปปปป-ดด-วว ชช:นน")).toBe("2569-05-03 07:20");
  });
});

describe("addDays & daysBetween", () => {
  test("addDays handles positive, negative, zero, month and year rollovers", () => {
    expect(addDays("2026-12-25", 0)).toBe("2026-12-25");
    expect(addDays("2026-12-25", 5)).toBe("2026-12-30");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2024-02-28", 1)).toBe("2024-02-29");
    expect(addDays("2024-02-29", 1)).toBe("2024-03-01");
    expect(addDays("2026-02-28", 1)).toBe("2026-03-01");
  });

  test("daysBetween calculates signed calendar day differences", () => {
    expect(daysBetween("2026-12-25", "2026-12-25")).toBe(0);
    expect(daysBetween("2026-12-25", "2026-12-30")).toBe(5);
    expect(daysBetween("2026-12-30", "2026-12-25")).toBe(-5);
    expect(daysBetween("2024-02-28", "2024-03-01")).toBe(2);
    expect(daysBetween("2026-02-28", "2026-03-01")).toBe(1);
    expect(daysBetween("2026-01-01", "2027-01-01")).toBe(365);
  });

  test("parseISODate and toISODate round-trip cleanly", () => {
    expect(toISODate(parseISODate("2026-08-19"))).toBe("2026-08-19");
  });
});
