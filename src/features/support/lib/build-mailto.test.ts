import { describe, expect, it } from "vitest";

import type { ContactFormValues } from "@/features/support/schemas/contact-form.schema";

import { buildEmailBody, buildEmailSubject, buildMailtoUrl } from "./build-mailto";

const values: ContactFormValues = {
  name: "",
  email: "tester@example.com",
  reason: "tester",
  device: "",
  message: "Quiero probar & opinar + rápido",
};

describe("buildMailtoUrl", () => {
  it("usa el motivo como asunto", () => {
    expect(buildEmailSubject(values, "Slotfaig")).toBe("[Slotfaig] Quiero ser tester");
  });

  it("incluye el correo de respuesta y omite el dispositivo vacío", () => {
    const body = buildEmailBody(values, "0.13.0");
    expect(body).toContain("Correo: tester@example.com");
    expect(body).toContain("Nombre: (sin nombre)");
    expect(body).not.toContain("Dispositivo:");
  });

  it("codifica espacios como %20 y conserva & y + del mensaje", () => {
    const url = buildMailtoUrl(values, {
      to: "a@b.com",
      appName: "Slotfaig",
      appVersion: "0.13.0",
    });
    expect(url.startsWith("mailto:a@b.com?subject=")).toBe(true);
    expect(url).not.toContain("+");
    const body = new URL(url).searchParams.get("body");
    expect(body).toContain("Quiero probar & opinar + rápido");
  });
});
