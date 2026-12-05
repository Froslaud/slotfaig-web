"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2Icon, CopyIcon, MailIcon, SendIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm, useWatch, type UseFormRegisterReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { businessConfig } from "@/config/business.config";
import {
  buildEmailBody,
  buildEmailSubject,
  buildMailtoUrl,
} from "@/features/support/lib/build-mailto";
import {
  contactFormSchema,
  contactReasons,
  isContactReason,
  type ContactFormValues,
} from "@/features/support/schemas/contact-form.schema";
import { cn } from "@/lib/utils";

const messagePlaceholders: Record<ContactFormValues["reason"], string> = {
  tester:
    "Contanos si ya jugaste juegos parecidos. Importante: el correo de arriba tiene que ser el de tu cuenta de Google Play.",
  error: "¿Qué pasó? ¿Qué estabas haciendo justo antes? ¿Pasa siempre?",
  pregunta: "Escribí tu pregunta o idea.",
  privacidad: "Contanos qué necesitás sobre tus datos.",
  otro: "Escribí tu mensaje.",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialReason = searchParams.get("motivo");
  const [sentValues, setSentValues] = useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      reason: isContactReason(initialReason) ? initialReason : "pregunta",
      device: "",
      message: "",
    },
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = form;
  const reason = useWatch({ control, name: "reason" });

  const onSubmit = (values: ContactFormValues) => {
    window.location.assign(
      buildMailtoUrl(values, {
        to: businessConfig.contact.email,
        appName: businessConfig.name,
        appVersion: businessConfig.app.version,
      }),
    );
    setSentValues(values);
  };

  const copyMessage = async () => {
    if (!sentValues) return;
    const text = `Para: ${businessConfig.contact.email}\nAsunto: ${buildEmailSubject(sentValues, businessConfig.name)}\n\n${buildEmailBody(sentValues, businessConfig.app.version)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sentValues ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 py-8 text-center"
          role="status"
        >
          <CheckCircle2Icon className="text-gold size-14" aria-hidden />
          <h3 className="font-display text-2xl font-bold">Abrimos tu app de correo</h3>
          <p className="text-muted-foreground max-w-md">
            Revisá el mensaje y tocá enviar. Si no se abrió nada, copiá el texto y mandalo a{" "}
            <a
              href={`mailto:${businessConfig.contact.email}`}
              className="text-foreground font-semibold underline"
            >
              {businessConfig.contact.email}
            </a>
            .
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={copyMessage}>
              <CopyIcon aria-hidden />
              {copied ? "¡Copiado!" : "Copiar mensaje"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setSentValues(null);
                setCopied(false);
                reset();
              }}
            >
              Escribir otro
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid gap-5 sm:grid-cols-2"
        >
          <Field label="Motivo" error={errors.reason?.message} className="sm:col-span-2">
            {(id, describedBy) => (
              <select
                id={id}
                aria-describedby={describedBy}
                aria-invalid={Boolean(errors.reason)}
                className="border-input bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 h-11 w-full rounded-md border px-3 text-base outline-none focus-visible:ring-[3px]"
                {...register("reason")}
              >
                {contactReasons.map((item) => (
                  <option key={item.value} value={item.value} className="bg-popover">
                    {item.label}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <TextField
            label="Nombre (opcional)"
            autoComplete="name"
            error={errors.name?.message}
            registration={register("name")}
          />
          <TextField
            label={reason === "tester" ? "Correo de tu cuenta de Google Play" : "Tu correo"}
            type="email"
            autoComplete="email"
            inputMode="email"
            error={errors.email?.message}
            registration={register("email")}
          />

          {reason === "error" ? (
            <TextField
              label="Teléfono y versión de Android"
              placeholder="Ej.: Samsung A54, Android 15"
              error={errors.device?.message}
              registration={register("device")}
              className="sm:col-span-2"
            />
          ) : null}

          <Field label="Mensaje" error={errors.message?.message} className="sm:col-span-2">
            {(id, describedBy) => (
              <Textarea
                id={id}
                rows={6}
                placeholder={messagePlaceholders[reason]}
                aria-describedby={describedBy}
                aria-invalid={Boolean(errors.message)}
                className="min-h-36 text-base"
                {...register("message")}
              />
            )}
          </Field>

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <MailIcon className="size-4 shrink-0" aria-hidden />
              Se abre tu app de correo con el mensaje listo. No guardamos nada en esta página.
            </p>
            <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
              <SendIcon aria-hidden />
              Preparar correo
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  className?: string;
  children: (id: string, describedBy: string | undefined) => React.ReactNode;
};

function Field({ label, error, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      {children(id, error ? errorId : undefined)}
      {error ? (
        <p id={errorId} className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = Omit<React.ComponentProps<typeof Input>, "id"> & {
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

function TextField({ label, error, registration, className, ...inputProps }: TextFieldProps) {
  return (
    <Field label={label} error={error} className={className}>
      {(id, describedBy) => (
        <Input
          id={id}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className="h-11 text-base"
          {...inputProps}
          {...registration}
        />
      )}
    </Field>
  );
}
