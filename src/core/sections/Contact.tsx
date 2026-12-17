import { useState, type FormEvent } from "react";
import "./Contact.css";
import Section from "../components/Section";
import Button from "../components/Button";
import type { ContactSection, ContactField } from "../types";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact({ heading, address, mapEmbedUrl, subject, extraFields, submitLabel, metaName }: ContactSection) {
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  const source = (import.meta.env.VITE_DEMO ?? "unknown").trim().toLowerCase() || "unknown";
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formspreeId) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" heading={heading}>
      <div className="contact__layout">
        <div className="contact__info">
          <p className="contact__address">{address}</p>
          {mapEmbedUrl && (
            <iframe
              src={mapEmbedUrl}
              className="contact__map"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location map"
            />
          )}
        </div>

        <div className="contact__form-wrap">
          {status === "sent" ? (
            <p className="contact__feedback contact__feedback--ok">
              {submitLabel ? "Request received! We will confirm shortly." : "Message sent. We will get back to you soon."}
            </p>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <input type="hidden" name="source" value={source} />
              <input type="hidden" name="_subject" value={`New inquiry from ${metaName ?? "unknown"} (${source})`} />
              {subject && <input type="hidden" name="subject" value={subject} />}

              <label className="contact__label">
                Name
                <input className="contact__input" name="name" type="text" required autoComplete="name" />
              </label>
              <label className="contact__label">
                Email
                <input className="contact__input" name="email" type="email" required autoComplete="email" />
              </label>

              {extraFields && extraFields.map((f) => (
                <FieldRenderer key={f.name} field={f} />
              ))}

              {!extraFields?.find((f) => f.type === "textarea") && (
                <label className="contact__label">
                  Message
                  <textarea className="contact__input contact__textarea" name="message" rows={4} />
                </label>
              )}

              {status === "error" && (
                <p className="contact__feedback contact__feedback--err">Something went wrong. Please try again.</p>
              )}
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : (submitLabel ?? "Send message")}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

function FieldRenderer({ field }: { field: ContactField }) {
  const { name, label, type, required, options, placeholder } = field;
  const cls = "contact__input";

  if (type === "textarea") {
    return (
      <label className="contact__label">
        {label}
        <textarea className={`${cls} contact__textarea`} name={name} required={required} placeholder={placeholder} rows={3} />
      </label>
    );
  }

  if (type === "select" && options) {
    return (
      <label className="contact__label">
        {label}
        <select className={cls} name={name} required={required}>
          <option value="">Select…</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    );
  }

  return (
    <label className="contact__label">
      {label}
      <input className={cls} name={name} type={type} required={required} placeholder={placeholder} />
    </label>
  );
}
