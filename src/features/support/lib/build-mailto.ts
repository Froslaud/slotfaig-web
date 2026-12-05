import {
  contactReasons,
  type ContactFormValues,
} from "@/features/support/schemas/contact-form.schema";

type MailtoOptions = {
  to: string;
  appName: string;
  appVersion: string;
};

export function buildEmailSubject(values: ContactFormValues, appName: string): string {
  const reason = contactReasons.find((item) => item.value === values.reason)?.label ?? "Consulta";
  return `[${appName}] ${reason}`;
}

export function buildEmailBody(values: ContactFormValues, appVersion: string): string {
  const lines = [
    values.message,
    "",
    "—",
    `Nombre: ${values.name || "(sin nombre)"}`,
    `Correo: ${values.email}`,
  ];
  if (values.device) lines.push(`Dispositivo: ${values.device}`);
  lines.push(`Versión del juego en la web: ${appVersion}`);
  return lines.join("\n");
}

/** Arma un enlace mailto: el sitio no envía nada; el correo sale desde la app del usuario. */
export function buildMailtoUrl(values: ContactFormValues, options: MailtoOptions): string {
  const params = new URLSearchParams({
    subject: buildEmailSubject(values, options.appName),
    body: buildEmailBody(values, options.appVersion),
  });
  // URLSearchParams codifica los espacios como "+", que los clientes de correo no entienden.
  return `mailto:${options.to}?${params.toString().replace(/\+/g, "%20")}`;
}
