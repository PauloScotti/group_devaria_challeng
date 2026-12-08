import { describe, expect, it } from "vitest";
import { excerptWithHighlight } from "../utils/search";

describe("excerptWithHighlight", () => {
  it("destaca o termo sem diferenciar maiúsculas e mantém o texto original", () => {
    expect(excerptWithHighlight("Notícias sobre React 19", "react")).toEqual({
      before: "Notícias sobre ",
      match: "React",
      after: " 19",
    });
  });

  it("recorta textos longos com reticências dos dois lados", () => {
    const text = "a".repeat(200) + "alvo" + "b".repeat(200);
    const { before, match, after } = excerptWithHighlight(text, "alvo");
    expect(before.startsWith("...")).toBe(true);
    expect(match).toBe("alvo");
    expect(after.endsWith("...")).toBe(true);
    expect(before.length).toBe(83);
  });

  it("HTML na notícia ou na busca continua sendo texto", () => {
    const payload = '<img src=x onerror="alert(1)">';
    expect(excerptWithHighlight("antes " + payload, payload)).toEqual({
      before: "antes ",
      match: payload,
      after: "",
    });
  });

  it("sem o termo no texto, mostra o começo", () => {
    expect(excerptWithHighlight("curto", "zzz")).toEqual({ before: "curto", match: "", after: "" });
    expect(excerptWithHighlight("x".repeat(300), "zzz").before.length).toBe(163);
    expect(excerptWithHighlight(undefined, "a")).toEqual({ before: "", match: "", after: "" });
  });
});
