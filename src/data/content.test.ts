import { describe, expect, it } from "vitest";
import { categories, clients, images, manifestoQuotes, publications } from "./content";

describe("portfolio content data", () => {
  it("has unique image ids", () => {
    const ids = images.map((image) => image.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses https image URLs on the known CDN", () => {
    for (const image of images) {
      const url = new URL(image.src);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("images.unsplash.com");
    }
  });

  it("uses only known categories and positive dimensions", () => {
    for (const image of images) {
      expect(categories).toContain(image.category);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
      expect(image.alt.length).toBeGreaterThan(0);
    }
  });

  it("keeps required copy non-empty", () => {
    expect(manifestoQuotes.length).toBeGreaterThan(0);
    expect(clients.length).toBeGreaterThan(0);
    expect(publications.length).toBeGreaterThan(0);
    expect(categories[0]).toBe("all");
  });
});
