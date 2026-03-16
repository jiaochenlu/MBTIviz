import { describe, it, expect } from "vitest";
import { hello } from "./hello";

describe("hello", () => {
  it("returns default greeting when no name is provided", () => {
    expect(hello()).toBe("Hello, World!");
  });

  it("returns personalized greeting when a name is provided", () => {
    expect(hello("Alice")).toBe("Hello, Alice!");
  });

  it("handles empty string name", () => {
    expect(hello("")).toBe("Hello, World!");
  });
});
