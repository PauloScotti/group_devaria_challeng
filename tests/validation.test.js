import { describe, expect, it } from "vitest";
import { checkCategory, checkConfirmPassword, checkEmail, checkTitle } from "../utils/validation";
import { formatDate } from "../utils/date";

describe("validação", () => {
  it("categoria precisa ser um id do banco", () => {
    expect(checkCategory("65a1f0c2e4b0a1b2c3d4e5f6")).toBe(true);
    expect(checkCategory("")).toBe(false);
    expect(checkCategory("Selecione uma categoria")).toBe(false);
  });

  it("e-mail vazio não estoura", () => {
    expect(checkEmail(undefined)).toBe(false);
    expect(checkEmail("ana@x.com")).toBe(true);
  });

  it("título e confirmação de senha", () => {
    expect(checkTitle("  ")).toBe(false);
    expect(checkTitle("Nova versão")).toBe(true);
    expect(checkConfirmPassword("segredo", "segredo")).toBe(true);
    expect(checkConfirmPassword("segredo", "outro")).toBe(false);
  });

  it("data de publicação no dia gravado", () => {
    expect(formatDate("2024-03-01T00:00:00.000Z")).toBe("01/03/2024");
    expect(formatDate(undefined)).toBe("");
  });
});
