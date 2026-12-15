"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm({ locale }: { locale: "fr" | "en" }) {
  const fr = locale === "fr";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  const key = useRef("");
  const names = ["name", "email", "message", "website", "phone"] as const;
  const labels = {
    name: fr ? "Nom" : "Name",
    email: "E-mail",
    message: fr ? "Votre besoin ou votre message" : "Your project or message",
    website: fr ? "Site web (facultatif)" : "Website (optional)",
    phone: fr ? "Téléphone (facultatif)" : "Phone (optional)",
  };
  const invalid = fr ? "Vérifiez ce champ." : "Please check this field.";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const report = (issues: Record<string, string>) => {
      setErrors(issues);
      setStatus(fr ? "Certains champs sont à corriger." : "Please correct the highlighted fields.");
      (form.elements.namedItem(Object.keys(issues)[0]) as HTMLElement)?.focus();
    };
    const issues: Record<string, string> = {};
    for (const field of Array.from(form.elements)) {
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        if (!field.validity.valid || (field.required && !field.value.trim()))
          issues[field.name] = field.validationMessage || invalid;
      }
    }
    if (Object.keys(issues).length) return report(issues);
    locked.current = true;
    setBusy(true);
    setErrors({});
    setStatus("");
    try {
      key.current ||= crypto.randomUUID();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key.current },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.has("consent") }),
      });
      const result = await res.json();
      if (res.status === 422 && result.errors?.length) {
        report(Object.fromEntries(result.errors.map((name: string) => [name, invalid])));
      } else if (!res.ok) {
        throw new Error();
      } else {
        setStatus(
          result.simulated
            ? fr
              ? "Simulation réussie. Aucun e-mail envoyé."
              : "Test successful. No email was sent."
            : fr
              ? "Demande transmise."
              : "Request submitted."
        );
        form.reset();
        key.current = "";
      }
    } catch {
      setStatus(
        fr
          ? "Envoi indisponible. Réessayez ou utilisez le lien e-mail."
          : "Sending is unavailable. Try again or use the email link."
      );
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  const control = "mt-1 block w-full rounded-md border bg-background p-3";
  return (
    <form
      name="contact"
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={submit}
      onChange={() => {
        key.current = "";
      }}
      className="mt-6 grid gap-4"
    >
      <p>
        {fr
          ? "Recette privée : utilisez des données fictives. Envoi simulé, sans conservation."
          : "Private preview: use fictional details. Submissions are simulated and discarded."}
      </p>
      <fieldset disabled={busy} className="grid min-w-0 gap-4">
        {names.map((name) => {
          const props = {
            id: name,
            name,
            required: ["name", "email", "message"].includes(name),
            "aria-invalid": !!errors[name],
            "aria-describedby": errors[name] ? name + "-error" : undefined,
            className: control,
          };
          return (
            <div key={name}>
              <label htmlFor={name}>{labels[name]}</label>
              {name === "message" ? (
                <textarea {...props} rows={5} maxLength={4000} />
              ) : (
                <input
                  {...props}
                  type={name === "email" ? "email" : name === "phone" ? "tel" : "text"}
                  maxLength={{ name: 100, email: 254, website: 2048, phone: 32 }[name]}
                />
              )}
              {errors[name] && (
                <p id={name + "-error"} className="text-sm">
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
        <input type="text" hidden name="bot-field" autoComplete="off" />
        <label>
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />{" "}
          {fr
            ? "J’accepte le traitement de ma demande."
            : "I agree to the processing of my request."}
        </label>
        {errors.consent && <p id="consent-error">{errors.consent}</p>}
        <a className="underline" href={fr ? "/politique-de-confidentialite" : "/en/privacy-policy"}>
          {fr ? "Confidentialité" : "Privacy policy"}
        </a>
        <Button type="submit" variant="cta" disabled={busy}>
          {fr ? "Tester ma demande" : "Test my request"}
        </Button>
      </fieldset>
      <p role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
