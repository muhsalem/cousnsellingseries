import { describe, expect, it } from "vitest";
import { ASPECTS, lifespanPrograms, liveSeries, sessionTypes, stages, suggestedGoals } from "@/data/lifespan";

describe("lifespan stages", () => {
  it("has nine stages numbered 1..9 with unique ids", () => {
    expect(stages.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(new Set(stages.map((s) => s.id)).size).toBe(9);
  });
  it("answers all fourteen headings for every stage", () => {
    expect(ASPECTS).toHaveLength(14);
    for (const s of stages) expect(s.content).toHaveLength(14);
  });
  it("links programs, live series and sessions only to existing items", () => {
    const ids = new Set(stages.map((s) => s.id));
    for (const x of [...lifespanPrograms, ...liveSeries]) for (const id of x.stages) expect(ids.has(id)).toBe(true);
    for (const s of stages) expect(sessionTypes.some((t) => t.id === s.session)).toBe(true);
    expect(lifespanPrograms).toHaveLength(8);
    expect(liveSeries).toHaveLength(6);
  });
});

describe("reflection tool", () => {
  it("suggests goals only for statements marked as needing attention", () => {
    const stage = stages[0]!;
    expect(suggestedGoals(stage, {})).toEqual([]);
    expect(suggestedGoals(stage, { 0: "ok", 1: "attention", 2: "na", 3: "attention" })).toEqual([
      stage.reflection[1]!.goal,
      stage.reflection[3]!.goal,
    ]);
  });
});
