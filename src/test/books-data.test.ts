import { describe, expect, it } from "vitest";
import { audiences, books } from "@/data/books";

describe("books data", () => {
  it("holds seven books numbered 1 to 7 with unique ids", () => {
    expect(books).toHaveLength(7);
    expect(books.map((b) => b.number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(new Set(books.map((b) => b.id)).size).toBe(7);
  });

  it("lists الإرشاد الوجداني as book 7", () => {
    const book = books.find((b) => b.id === "emotional");
    expect(book?.title).toBe("الإرشاد الوجداني");
    expect(book?.number).toBe(7);
  });

  it("points every audience recommendation at a real book", () => {
    const ids = new Set(books.map((b) => b.id));
    for (const audience of audiences) {
      for (const id of audience.books) expect(ids.has(id)).toBe(true);
    }
  });
});
