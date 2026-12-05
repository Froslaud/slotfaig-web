import { z } from "zod";

export const contactReasons = [
  { value: "tester", label: "Quiero ser tester" },
  { value: "error", label: "Reportar un error" },
  { value: "pregunta", label: "Pregunta o sugerencia" },
  { value: "privacidad", label: "Privacidad o mis datos" },
  { value: "otro", label: "Otro tema" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["value"];

const reasonValues = contactReasons.map((reason) => reason.value) as [
  ContactReason,
  ...ContactReason[],
];

export const contactFormSchema = z
  .object({
    name: z.string().trim().max(80, "Usá como máximo 80 caracteres."),
    email: z.email("Escribí un correo válido.").trim().max(120),
    reason: z.enum(reasonValues, { error: "Elegí un motivo." }),
    device: z.string().trim().max(120, "Usá como máximo 120 caracteres."),
    message: z
      .string()
      .trim()
      .min(10, "Contanos un poco más (al menos 10 caracteres).")
      .max(2000, "Usá como máximo 2000 caracteres."),
  })
  .superRefine((data, ctx) => {
    if (data.reason === "error" && data.device.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["device"],
        message: "Decinos qué teléfono usás para poder reproducir el error.",
      });
    }
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function isContactReason(value: string | null): value is ContactReason {
  return value !== null && (reasonValues as string[]).includes(value);
}
