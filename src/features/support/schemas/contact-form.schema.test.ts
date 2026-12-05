import { describe, expect, it } from "vitest";

import { contactFormSchema, isContactReason } from "./contact-form.schema";

const valid = {
  name: "Ana",
  email: "ana@example.com",
  reason: "pregunta",
  device: "",
  message: "¿Cuándo sale la Arena?",
};

describe("contactFormSchema", () => {
  it("acepta un mensaje válido y recorta espacios", () => {
    const result = contactFormSchema.parse({ ...valid, name: "  Ana  " });
    expect(result.name).toBe("Ana");
  });

  it("rechaza correos inválidos", () => {
    expect(contactFormSchema.safeParse({ ...valid, email: "no-es-correo" }).success).toBe(false);
  });

  it("rechaza mensajes muy cortos o muy largos", () => {
    expect(contactFormSchema.safeParse({ ...valid, message: "hola" }).success).toBe(false);
    expect(contactFormSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(
      false,
    );
  });

  it("rechaza motivos desconocidos", () => {
    expect(contactFormSchema.safeParse({ ...valid, reason: "spam" }).success).toBe(false);
  });

  it("pide el dispositivo solo para reportes de error", () => {
    const missing = contactFormSchema.safeParse({ ...valid, reason: "error" });
    expect(missing.success).toBe(false);
    expect(missing.error?.issues[0]?.path).toEqual(["device"]);
    expect(
      contactFormSchema.safeParse({ ...valid, reason: "error", device: "Pixel 8, Android 16" })
        .success,
    ).toBe(true);
  });
});

describe("isContactReason", () => {
  it("reconoce solo los motivos definidos", () => {
    expect(isContactReason("tester")).toBe(true);
    expect(isContactReason("hack")).toBe(false);
    expect(isContactReason(null)).toBe(false);
  });
});
