"use client";

import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";
import { gmail, MAIL } from "./mail";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", auto: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com", auto: "email" },
  { name: "company", label: "Company", type: "text", placeholder: "Company", auto: "organization" },
  { name: "budget", label: "Budget", type: "text", placeholder: "Rough range", auto: "off" },
  { name: "timeline", label: "Timeline", type: "text", placeholder: "When", auto: "off" },
];

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
/** With all three EmailJS settings the form sends by itself; without them it opens the message in Gmail. */
const DIRECT = Boolean(SERVICE && TEMPLATE && KEY);

function draft(form: HTMLFormElement) {
  const data = new FormData(form);
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const lines = FIELDS.filter((f) => get(f.name)).map((f) => `${f.label}: ${get(f.name)}`);
  // Very long links are refused by Gmail, so the problem text is capped.
  return gmail(`Project enquiry from ${get("company") || get("name")}`, `${get("problem").slice(0, 1500)}\n\n${lines.join("\n")}`);
}

const REQUIRED_FIELDS = new Set(["name", "email"]);

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");

  // A page can start the message (parts picked, product asked about), but never over something the visitor typed.
  const started = useRef("");
  useEffect(() => {
    const take = (e: Event) => {
      const box = formRef.current?.elements.namedItem("problem") as HTMLTextAreaElement | null;
      const text = `${(e as CustomEvent<string>).detail}\n`;
      if (box && (!box.value || box.value === started.current)) { box.value = text; started.current = text; }
    };
    window.addEventListener("azuo:start", take);
    return () => window.removeEventListener("azuo:start", take);
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!SERVICE || !TEMPLATE || !KEY) {
      const url = draft(formRef.current);
      setDraftUrl(url);
      window.open(url, "_blank", "noopener");
      return;
    }

    setSending(true);
    setError(false);

    try {
      await emailjs.sendForm(
        SERVICE,
        TEMPLATE,
        formRef.current,
        { publicKey: KEY },
      );
      setSent(true);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="top"><div className="container"><h2>Tell us what you&rsquo;re trying to solve.</h2></div></div>
      <div className="container">
        <div className="contact__grid">
          <div className="contact__words">
            <p className="lead">
              Bring the problem nobody else knows how to solve. We&rsquo;ll tell you how we&rsquo;d engineer it.
            </p>
            <p>For startups, teams, and businesses solving problems existing software can&rsquo;t handle.</p>
            <a className="contact__mail" href={gmail()} target="_blank" rel="noopener">{MAIL}</a>
          </div>
          <div className="contact__panel">
            {sent ? (
              <div className="contact__done" role="status">
                <h3>Got it.</h3>
                <p>We read every one of these ourselves. Expect a reply, not an autoresponder.</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit}>
                {FIELDS.map((f) => (
                  <label key={f.name} className="field">
                    <span>{f.label}{!REQUIRED_FIELDS.has(f.name) && " (optional)"}</span>
                    <input required={REQUIRED_FIELDS.has(f.name)} type={f.type} name={f.name} placeholder={f.placeholder} autoComplete={f.auto} />
                  </label>
                ))}
                <label className="field field--wide">
                  <span>Problem</span>
                  <textarea required name="problem" rows={3} placeholder="What are you trying to solve?" />
                </label>
                {error && (
                  <p className="contact__error" role="alert">
                    Something went wrong sending that. Please try again, or email {MAIL}.
                  </p>
                )}
                {draftUrl && (
                  <p className="field--wide" role="status">
                    Your message is ready in Gmail. Press Send there to reach us. <a href={draftUrl} target="_blank" rel="noopener">Open it again</a>
                  </p>
                )}
                <button type="submit" disabled={sending} className="btn">{sending ? "Sending…" : DIRECT ? "Book discovery call" : "Continue in Gmail"}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
