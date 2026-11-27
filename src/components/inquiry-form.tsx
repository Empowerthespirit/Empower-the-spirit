"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mailLines, org } from "@/lib/site";

export type InquiryKind = "mentorship" | "partner" | "volunteer" | "gift";

type Values = Record<string, string>;

const fieldClass = "h-11 bg-card px-3 text-base md:text-base";

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function makeRef() {
  return `ETS-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [letter, setLetter] = useState<string | null>(null);
  const [refCode, setRefCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const letterRef = useRef<HTMLPreElement>(null);

  const set = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const validate = (input: Values) => {
    const next: Record<string, string> = {};
    const name = input.name?.trim() ?? "";
    if (name.length < 2) next.name = "Add a name, even a first name.";

    if (kind === "mentorship") {
      if (!input.where) next.where = "Choose the one that fits.";
      if ((input.reach?.trim().length ?? 0) < 3) {
        next.reach = "Say how Charmaine can reach you, or that you will see her at group.";
      }
      if ((input.note?.trim().length ?? 0) < 10) {
        next.note = "Write a sentence about what you want from the time together.";
      }
    }

    if (kind === "partner") {
      if ((input.business?.trim().length ?? 0) < 2) {
        next.business = "Add the business name.";
      }
      if ((input.does?.trim().length ?? 0) < 8) {
        next.does = "Say what the business actually does, in plain words.";
      }
      const phoneOk = digits(input.phone ?? "").length >= 10;
      const emailOk = validEmail(input.email ?? "");
      if (!phoneOk && !emailOk) {
        next.phone = "Add a working phone or email so she can answer you.";
        next.email = "Add a working phone or email so she can answer you.";
      } else {
        if (input.phone && !phoneOk) next.phone = "That phone looks short. Use 10 digits.";
        if (input.email && !emailOk) next.email = "That email looks incomplete.";
      }
      if (!input.serve) next.serve = "Choose who you might be able to serve.";
    }

    if (kind === "volunteer") {
      if ((input.city?.trim().length ?? 0) < 2) next.city = "Add your city.";
      if (digits(input.phone ?? "").length < 10) {
        next.phone = "Add a phone with 10 digits.";
      }
      if (!validEmail(input.email ?? "")) next.email = "Add an email she can write back to.";
      if (!input.often) next.often = "Choose how often you can show up.";
      if ((input.why?.trim().length ?? 0) < 10) {
        next.why = "Write a few words about why you want to meet the women.";
      }
      if (input.agree !== "yes") {
        next.agree = "Read the agreement and check it before you prepare the note.";
      }
    }

    if (kind === "gift") {
      if (!input.plan) next.plan = "Choose how you plan to give.";
      if (input.amount && !(Number(input.amount) > 0)) {
        next.amount = "Use a dollar amount above zero, or leave it blank.";
      }
      if (input.email && !validEmail(input.email)) {
        next.email = "That email looks incomplete. You can leave it blank.";
      }
      if (input.phone && digits(input.phone).length < 10) {
        next.phone = "That phone looks short. You can leave it blank.";
      }
    }

    return next;
  };

  const buildLetter = (input: Values, code: string) => {
    const lines = [
      org.fullName,
      `Note ${code}`,
      "",
      `For: ${labelFor(kind)}`,
      `Name: ${input.name?.trim()}`,
    ];

    if (kind === "mentorship") {
      lines.push(
        `Where she is: ${input.where}`,
        `House or facility: ${input.place?.trim() || "(not given)"}`,
        `How to reach her: ${input.reach?.trim()}`,
        "",
        input.note?.trim() ?? "",
      );
    }
    if (kind === "partner") {
      lines.push(
        `Business: ${input.business?.trim()}`,
        `What they do: ${input.does?.trim()}`,
        `Could serve: ${input.serve}`,
        `Phone: ${input.phone?.trim() || "(none)"}`,
        `Email: ${input.email?.trim() || "(none)"}`,
        `Where we met: ${input.met?.trim() || "(not given)"}`,
        "",
        input.note?.trim() || "(no extra note)",
      );
    }
    if (kind === "volunteer") {
      lines.push(
        `City: ${input.city?.trim()}`,
        `Phone: ${input.phone?.trim()}`,
        `Email: ${input.email?.trim()}`,
        `Been inside a facility or house before: ${input.before || "(not said)"}`,
        `How often: ${input.often}`,
        "",
        input.why?.trim() ?? "",
        "",
        "Agrees: no photos of the women, follow the site's rules, and a background check if the facility requires one.",
      );
    }
    if (kind === "gift") {
      lines.push(
        `Plan: ${input.plan}`,
        `Amount: ${input.amount ? `$${input.amount}` : "(not set)"}`,
        `Phone: ${input.phone?.trim() || "(none)"}`,
        `Email: ${input.email?.trim() || "(none)"}`,
        "",
        input.note?.trim() || "(no extra note)",
      );
    }

    lines.push(
      "",
      "Mail this note, or hand it to Charmaine. The website does not send it.",
      ...mailLines,
      `EIN ${org.ein}`,
    );
    return lines.join("\n");
  };

  const errorList = useMemo(() => Object.entries(errors), [errors]);

  if (letter) {
    return (
      <div className="border border-border bg-card p-5 md:p-7">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Note {refCode} is ready
        </p>
        <h2 className="mt-2 text-3xl">The office does not have this yet.</h2>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Copy it, mail it, or put it in Charmaine&apos;s hand at a group or an
          event. Nothing on this form is emailed. The words stay on this screen
          until you clear them or leave the page.
        </p>
        <pre
          ref={letterRef}
          tabIndex={0}
          className="mt-5 overflow-x-auto border border-border bg-background p-4 text-sm leading-6 whitespace-pre-wrap"
        >
          {letter}
        </pre>
        {copyError ? (
          <p className="mt-3 text-sm text-destructive" role="alert">
            The browser blocked the copy button. The note above is selected.
            Copy it by hand.
          </p>
        ) : null}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            className="h-11 px-4 text-base"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(letter);
                setCopied(true);
                setCopyError(false);
                window.setTimeout(() => setCopied(false), 2000);
              } catch {
                setCopyError(true);
                const node = letterRef.current;
                if (!node) return;
                const range = document.createRange();
                range.selectNodeContents(node);
                const selection = window.getSelection();
                selection?.removeAllRanges();
                selection?.addRange(range);
              }
            }}
          >
            {copied ? "Copied" : "Copy the note"}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11 bg-card px-4 text-base"
            onClick={() => {
              setLetter(null);
              setValues({});
              setErrors({});
              setRefCode("");
              setCopied(false);
              setCopyError(false);
            }}
          >
            Clear this note
          </Button>
        </div>
        <p className="mt-4 text-sm leading-6">
          Mail it to {mailLines.join(", ")}.
        </p>
      </div>
    );
  }

  return (
    <form
      className="border border-border bg-card p-5 md:p-7"
      method="post"
      action="#"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const next = validate(values);
        setErrors(next);
        if (Object.keys(next).length > 0) {
          const first = Object.keys(next)[0];
          document.getElementById(first)?.focus();
          return;
        }
        const code = makeRef();
        setRefCode(code);
        setLetter(buildLetter(values, code));
        setValues({});
        setErrors({});
      }}
    >
      <h2 className="text-3xl">{headingFor(kind)}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {introFor(kind)} What you type stays on this screen until you clear it
        or leave the page. It is not emailed.{" "}
        <a href="#privacy" className="underline underline-offset-4">
          Privacy note
        </a>
      </p>

      {errorList.length > 0 ? (
        <div className="mt-4 border border-destructive/40 bg-destructive/5 p-3 text-sm" role="alert">
          <p className="font-medium">Fix {errorList.length === 1 ? "this" : "these"} before the note can be prepared.</p>
          <ul className="mt-2 list-disc pl-5">
            {errorList.map(([key, message]) => (
              <li key={key}>
                <a href={`#${key}`} className="underline">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4">
        <Field
          id="name"
          label="Your name"
          error={errors.name}
        >
          <Input
            id="name"
            autoComplete="name"
            value={values.name ?? ""}
            aria-invalid={Boolean(errors.name)}
            className={fieldClass}
            onChange={(event) => set("name", event.target.value)}
          />
        </Field>

        {kind === "mentorship" ? (
          <>
            <Field id="where" label="Where is she right now?" error={errors.where}>
              <NativeSelect
                id="where"
                value={values.where ?? ""}
                invalid={Boolean(errors.where)}
                onChange={(value) => set("where", value)}
              >
                <option value="">Choose one</option>
                <option>Inside a jail or prison</option>
                <option>In transitional housing</option>
                <option>Home, in the first stretch out</option>
                <option>I am writing for someone else</option>
              </NativeSelect>
            </Field>
            <Field
              id="place"
              label="Facility or house"
              hint="Optional. Skip this if saying it does not feel safe."
            >
              <Input
                id="place"
                value={values.place ?? ""}
                className={fieldClass}
                onChange={(event) => set("place", event.target.value)}
              />
            </Field>
            <Field
              id="reach"
              label="How can Charmaine reach you?"
              hint="A phone, an email, a counselor's name, or “I will see her at group.”"
              error={errors.reach}
            >
              <Textarea
                id="reach"
                value={values.reach ?? ""}
                aria-invalid={Boolean(errors.reach)}
                className="min-h-24 bg-background text-base md:text-base"
                onChange={(event) => set("reach", event.target.value)}
              />
            </Field>
            <Field id="note" label="What do you want from the time?" error={errors.note}>
              <Textarea
                id="note"
                value={values.note ?? ""}
                aria-invalid={Boolean(errors.note)}
                className="min-h-32 bg-background text-base md:text-base"
                onChange={(event) => set("note", event.target.value)}
              />
            </Field>
          </>
        ) : null}

        {kind === "partner" ? (
          <>
            <Field id="business" label="Business name" error={errors.business}>
              <Input
                id="business"
                value={values.business ?? ""}
                aria-invalid={Boolean(errors.business)}
                className={fieldClass}
                onChange={(event) => set("business", event.target.value)}
              />
            </Field>
            <Field
              id="does"
              label="What does the business actually do?"
              hint="Printing, hair, food, tax prep, staffing, rides, clothes. Say the real work."
              error={errors.does}
            >
              <Textarea
                id="does"
                value={values.does ?? ""}
                aria-invalid={Boolean(errors.does)}
                className="min-h-28 bg-background text-base md:text-base"
                onChange={(event) => set("does", event.target.value)}
              />
            </Field>
            <Field id="serve" label="Who could that work serve?" error={errors.serve}>
              <NativeSelect
                id="serve"
                value={values.serve ?? ""}
                invalid={Boolean(errors.serve)}
                onChange={(value) => set("serve", value)}
              >
                <option value="">Choose one</option>
                <option>Women still inside</option>
                <option>Women who are out</option>
                <option>Both</option>
                <option>I want Charmaine to tell me</option>
              </NativeSelect>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Phone" error={errors.phone}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone ?? ""}
                  aria-invalid={Boolean(errors.phone)}
                  className={fieldClass}
                  onChange={(event) => set("phone", event.target.value)}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={values.email ?? ""}
                  aria-invalid={Boolean(errors.email)}
                  className={fieldClass}
                  onChange={(event) => set("email", event.target.value)}
                />
              </Field>
            </div>
            <Field id="met" label="Where did you meet her?" hint="Optional.">
              <Input
                id="met"
                value={values.met ?? ""}
                className={fieldClass}
                onChange={(event) => set("met", event.target.value)}
              />
            </Field>
            <Field id="note" label="Anything else she should know" hint="Optional.">
              <Textarea
                id="note"
                value={values.note ?? ""}
                className="min-h-24 bg-background text-base md:text-base"
                onChange={(event) => set("note", event.target.value)}
              />
            </Field>
          </>
        ) : null}

        {kind === "volunteer" ? (
          <>
            <Field id="city" label="City" error={errors.city}>
              <Input
                id="city"
                autoComplete="address-level2"
                value={values.city ?? ""}
                aria-invalid={Boolean(errors.city)}
                className={fieldClass}
                onChange={(event) => set("city", event.target.value)}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Phone" error={errors.phone}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone ?? ""}
                  aria-invalid={Boolean(errors.phone)}
                  className={fieldClass}
                  onChange={(event) => set("phone", event.target.value)}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={values.email ?? ""}
                  aria-invalid={Boolean(errors.email)}
                  className={fieldClass}
                  onChange={(event) => set("email", event.target.value)}
                />
              </Field>
            </div>
            <Field id="before" label="Have you been inside a jail, prison, or transitional house?">
              <NativeSelect
                id="before"
                value={values.before ?? ""}
                onChange={(value) => set("before", value)}
              >
                <option value="">Choose one</option>
                <option>Yes</option>
                <option>No</option>
                <option>I would rather say that in person</option>
              </NativeSelect>
            </Field>
            <Field id="often" label="How often can you come?" error={errors.often}>
              <NativeSelect
                id="often"
                value={values.often ?? ""}
                invalid={Boolean(errors.often)}
                onChange={(value) => set("often", value)}
              >
                <option value="">Choose one</option>
                <option>Weekly</option>
                <option>Twice a month</option>
                <option>One day a month</option>
                <option>I can only come once</option>
                <option>I am not sure yet</option>
              </NativeSelect>
            </Field>
            <Field id="why" label="Why do you want to meet the women?" error={errors.why}>
              <Textarea
                id="why"
                value={values.why ?? ""}
                aria-invalid={Boolean(errors.why)}
                className="min-h-32 bg-background text-base md:text-base"
                onChange={(event) => set("why", event.target.value)}
              />
            </Field>
            <div>
              <label className="flex items-start gap-3 text-sm leading-6" htmlFor="agree">
                <input
                  id="agree"
                  type="checkbox"
                  className="mt-1 size-4 accent-[#37180c]"
                  checked={values.agree === "yes"}
                  aria-invalid={Boolean(errors.agree)}
                  onChange={(event) => set("agree", event.target.checked ? "yes" : "")}
                />
                <span>
                  I will not photograph or post the women. I will follow the
                  rules of the facility or the house. I understand a site may
                  require a background check before I can walk in.
                </span>
              </label>
              {errors.agree ? (
                <p id="agree-error" className="mt-2 text-sm text-destructive">
                  {errors.agree}
                </p>
              ) : null}
            </div>
          </>
        ) : null}

        {kind === "gift" ? (
          <>
            <Field id="plan" label="How do you plan to give?" error={errors.plan}>
              <NativeSelect
                id="plan"
                value={values.plan ?? ""}
                invalid={Boolean(errors.plan)}
                onChange={(value) => set("plan", value)}
              >
                <option value="">Choose one</option>
                <option>I will mail a check</option>
                <option>I will hand the gift to Charmaine</option>
                <option>I am still deciding</option>
              </NativeSelect>
            </Field>
            <Field
              id="amount"
              label="Amount, if you know it"
              hint="Optional. This does not charge a card."
              error={errors.amount}
            >
              <Input
                id="amount"
                inputMode="decimal"
                value={values.amount ?? ""}
                aria-invalid={Boolean(errors.amount)}
                className={fieldClass}
                onChange={(event) => set("amount", event.target.value.replace(/[^0-9.]/g, ""))}
              />
            </Field>
            <div className="flex flex-wrap gap-2">
              {[
                ["40", "Journals for one group"],
                ["75", "A week of bus fare"],
                ["150", "A month of visit costs"],
              ].map(([amount, label]) => (
                <button
                  key={amount}
                  type="button"
                  className="border border-border bg-background px-3 py-2 text-left text-sm hover:bg-accent"
                  onClick={() => set("amount", amount)}
                >
                  <span className="block font-medium">${amount}</span>
                  <span className="text-muted-foreground">{label}</span>
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Phone" hint="Optional." error={errors.phone}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone ?? ""}
                  aria-invalid={Boolean(errors.phone)}
                  className={fieldClass}
                  onChange={(event) => set("phone", event.target.value)}
                />
              </Field>
              <Field id="email" label="Email" hint="Optional." error={errors.email}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={values.email ?? ""}
                  aria-invalid={Boolean(errors.email)}
                  className={fieldClass}
                  onChange={(event) => set("email", event.target.value)}
                />
              </Field>
            </div>
            <Field id="note" label="A note for Charmaine" hint="Optional.">
              <Textarea
                id="note"
                value={values.note ?? ""}
                className="min-h-24 bg-background text-base md:text-base"
                onChange={(event) => set("note", event.target.value)}
              />
            </Field>
          </>
        ) : null}
      </div>

      <Button type="submit" className="mt-6 h-12 px-5 text-base">
        Prepare the note
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function NativeSelect({
  id,
  value,
  invalid,
  onChange,
  children,
}: {
  id: string;
  value: string;
  invalid?: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <select
      id={id}
      value={value}
      aria-invalid={invalid || undefined}
      className="h-11 w-full rounded-lg border border-input bg-card px-3 text-base"
      onChange={(event) => onChange(event.target.value)}
    >
      {children}
    </select>
  );
}

function headingFor(kind: InquiryKind) {
  if (kind === "mentorship") return "Ask for a mentor";
  if (kind === "partner") return "Tell her what you do";
  if (kind === "volunteer") return "Ask to meet the women";
  return "Tell her a gift is coming";
}

function introFor(kind: InquiryKind) {
  if (kind === "mentorship") {
    return "This prepares a note. Mail it, or give it to Charmaine at group. If you are inside and cannot send it, ask someone you trust to mail it for you.";
  }
  if (kind === "partner") {
    return "She wants the real work your business does, so she can see where it fits for a woman inside or a woman just home.";
  }
  if (kind === "volunteer") {
    return "A visit inside has to be cleared by the facility. This note starts that conversation. It does not book a date.";
  }
  return "There is no card form. A check goes in the mail, or a gift goes into her hand. This note tells her to watch for it.";
}

function labelFor(kind: InquiryKind) {
  if (kind === "mentorship") return "Mentorship";
  if (kind === "partner") return "Business";
  if (kind === "volunteer") return "Volunteer";
  return "Gift";
}
