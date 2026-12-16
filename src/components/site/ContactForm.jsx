import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Check, Loader2 } from "lucide-react";

const INTERESTS = [
  { value: "exchange", label: "Exchange / venue listing" },
  { value: "market_maker", label: "Market making & liquidity" },
  { value: "payments", label: "Payments or custody" },
  { value: "treasury", label: "Corporate treasury" },
  { value: "other", label: "Something else" },
];

const EMPTY = { name: "", email: "", organization: "", interest: "exchange", message: "" };

const FIELD =
  "w-full border border-border bg-background px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";
const LABEL = "font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground";

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Name, email and message are required.");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    try {
      const { error: dbError } = await supabase.from("contact_messages").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        organization: form.organization.trim(),
        interest: form.interest,
        message: form.message.trim(),
      });
      if (dbError) throw dbError;
      setForm(EMPTY);
      setState("sent");
    } catch (err) {
      setError("We could not send that. Please try again.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="border border-primary/30 bg-primary/5 p-8 lg:p-10">
        <span className="grid h-11 w-11 place-items-center border border-primary/40 text-primary">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-display text-2xl tracking-tight">Enquiry received.</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          The issuance desk reviews every request. Expect a reply from a named contact within two
          business days.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-primary transition-opacity hover:opacity-75"
        >
          Send another enquiry →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card p-7 lg:p-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="cf-name">
            Full name *
          </label>
          <input
            id="cf-name"
            className={`mt-2 ${FIELD}`}
            value={form.name}
            onChange={set("name")}
            placeholder="Alex Moreau"
            autoComplete="name"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-email">
            Work email *
          </label>
          <input
            id="cf-email"
            type="email"
            className={`mt-2 ${FIELD}`}
            value={form.email}
            onChange={set("email")}
            placeholder="alex@venue.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-org">
            Organisation
          </label>
          <input
            id="cf-org"
            className={`mt-2 ${FIELD}`}
            value={form.organization}
            onChange={set("organization")}
            placeholder="Exchange, fund or company"
            autoComplete="organization"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-interest">
            I am enquiring about
          </label>
          <select
            id="cf-interest"
            className={`mt-2 ${FIELD} appearance-none`}
            value={form.interest}
            onChange={set("interest")}
          >
            {INTERESTS.map((option) => (
              <option key={option.value} value={option.value} className="bg-background">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className={LABEL} htmlFor="cf-message">
          Message *
        </label>
        <textarea
          id="cf-message"
          rows={5}
          className={`mt-2 ${FIELD} resize-none`}
          value={form.message}
          onChange={set("message")}
          placeholder="Networks you settle on, expected volume, and what you need from the issuer."
        />
      </div>

      {state === "error" && (
        <p className="mt-4 border border-destructive/40 bg-destructive/10 px-4 py-3 text-[13px] text-foreground">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[12px] leading-relaxed text-muted-foreground">
          Submitted enquiries are reviewed by the NIS Tech issuance desk. We do not share them.
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="bevel inline-flex items-center justify-center gap-2 bg-primary px-7 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {state === "sending" ? "Sending" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}