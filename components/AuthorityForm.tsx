"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type SubmitEvent,
  type Ref,
} from "react";
import type { Content, FormField } from "@/lib/content";
import { selectOptions } from "@/lib/formOptions";
import Button from "@/components/Button";
import { ArrowDropDownIcon, CheckIcon } from "@/components/icons";

type FormContent = Content["authorityForm"];
type Errors = Record<string, string>;
// editing -> sending (fake request) -> leaving (form fades out) -> done
type Phase = "editing" | "sending" | "leaving" | "done";

const SIMULATED_REQUEST_MS = 2000;
const FADE_MS = 200;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*
  "Get Your Authority" form from the Figma frames. Fields are the "Text
  Input" component (56px variant): the label sits inside the field until it
  has a value, then floats onto the top border at 12/16. States from the
  component set: 1px neutral-400 border, dark border on hover, 2px primary
  border on focus, and for errors a red border and label with red helper
  text under the field (the component's hidden "Helper text" row).

  Validation runs on submit. Each invalid field gets its error state and a
  message tied to it with aria-describedby, and focus moves to the first
  one. After that, a message clears as soon as its field is fixed, and a
  field is checked again when the visitor leaves it. Nothing is sent
  anywhere (per the brief); a valid submit just shows a confirmation.
*/

const AUTHORITY = "authorityNeeded";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FormField, value: string): string {
  const v = value.trim();
  if (!v) {
    if (!field.required) return "";
    if (field.type === "email") return "Enter your email address";
    if (field.type === "tel") return "Enter your phone number";
    return `Enter your ${field.label.toLowerCase()}`;
  }
  if (field.type === "email" && !EMAIL.test(v)) {
    return "Enter an email address like name@example.com";
  }
  if (field.type === "tel") {
    const digits = v.replace(/\D/g, "");
    const ok = digits.length === 10 || (digits.length === 11 && digits[0] === "1");
    if (!ok) return "Enter a 10-digit phone number";
  }
  return "";
}

const autoComplete: Record<string, string> = {
  firstName: "given-name",
  lastName: "family-name",
  email: "email",
  phone: "tel",
  companyName: "organization",
  state: "address-level1",
};

export default function AuthorityForm({ form }: { form: FormContent }) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(form.fields.map((f) => [f.name, ""])),
  );
  const [authority, setAuthority] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("editing");
  // Locked pixel height of the area below the heading while it animates
  // from the form to the thank-you message; undefined means "auto".
  const [height, setHeight] = useState<number>();
  const formRef = useRef<HTMLFormElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  // Once the thank-you message is in the DOM, animate the area's height
  // from the form's height down to the message's, and bring it into view.
  useLayoutEffect(() => {
    if (phase !== "done" || !areaRef.current || !thanksRef.current) return;
    const reduced = prefersReducedMotion();
    void areaRef.current.offsetHeight; // commit the starting height first
    setHeight(reduced ? undefined : thanksRef.current.offsetHeight);
    const heading = thanksRef.current.querySelector<HTMLElement>("h3");
    heading?.focus({ preventScroll: true });
    thanksRef.current.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  }, [phase]);

  const authorityError = (selected: string[]) =>
    selected.length ? "" : "Select at least one";

  const setError = (name: string, message: string) =>
    setErrors((prev) => {
      if ((prev[name] ?? "") === message) return prev;
      const next = { ...prev };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });

  const onChange = (field: FormField, value: string) => {
    setValues((prev) => ({ ...prev, [field.name]: value }));
    // Clear an error the moment it is fixed, but don't raise new ones
    // while the visitor is still typing.
    if (errors[field.name] && !validateField(field, value)) setError(field.name, "");
  };

  const onBlur = (field: FormField) => {
    // Only re-check fields the visitor has already been told about, so
    // tabbing through an untouched form stays quiet.
    if (field.name in errors) setError(field.name, validateField(field, values[field.name]));
  };

  const toggleAuthority = (option: string, checked: boolean) => {
    const next = checked
      ? [...authority, option]
      : authority.filter((o) => o !== option);
    setAuthority(next);
    if (errors[AUTHORITY]) setError(AUTHORITY, authorityError(next));
  };

  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase !== "editing") return;
    const next: Errors = {};
    for (const field of form.fields) {
      const message = validateField(field, values[field.name]);
      if (message) next[field.name] = message;
    }
    const authorityMessage = authorityError(authority);
    if (authorityMessage) next[AUTHORITY] = authorityMessage;
    setErrors(next);

    const firstInvalid = [...form.fields.map((f) => f.name), AUTHORITY].find(
      (name) => next[name],
    );
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    // Nothing is sent anywhere (per the brief). A 2-second wait stands in
    // for the request, then the form fades out and the thank-you message
    // takes its place.
    const reduced = prefersReducedMotion();
    setPhase("sending");
    later(() => {
      setPhase("leaving");
      later(() => {
        setHeight(areaRef.current?.offsetHeight);
        setPhase("done");
      }, reduced ? 0 : FADE_MS);
    }, SIMULATED_REQUEST_MS);
  };

  // Rows of two fields from 960 up, as in the design. On phone they stack,
  // 24px apart inside a row and 29px between rows.
  const rows: FormField[][] = [];
  for (let i = 0; i < form.fields.length; i += 2) rows.push(form.fields.slice(i, i + 2));

  return (
    <section
      id={form.id}
      aria-labelledby="authority-heading"
      className="authority-form py-6 tablet:py-[76px] desktop:py-18"
    >
      <div className="mx-auto max-w-[624px] px-6">
        <h2
          id="authority-heading"
          className="text-center text-400 leading-6 font-black text-neutral-1000 tablet:text-600 tablet:leading-9 tablet:font-bold"
        >
          {form.heading}
        </h2>

        <div
          ref={areaRef}
          style={{ height }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget) setHeight(undefined);
          }}
          className="mt-8 overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none"
        >
        {phase === "done" ? (
          <Thanks ref={thanksRef} />
        ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          aria-busy={phase === "sending" || undefined}
          className={`flex flex-col gap-8 transition-opacity duration-200 motion-reduce:transition-none ${
            phase === "leaving" ? "opacity-0" : ""
          }`}
        >
          <div className="flex flex-col gap-[29px]">
            {rows.map((row) => (
              <div key={row[0].name} className="grid gap-6 tablet:grid-cols-2 tablet:items-start">
                {row.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={values[field.name]}
                    error={errors[field.name]}
                    onChange={(v) => onChange(field, v)}
                    onBlur={() => onBlur(field)}
                  />
                ))}
              </div>
            ))}
          </div>

          <fieldset aria-describedby={errors[AUTHORITY] ? "authority-error" : undefined}>
            <legend className="text-300 leading-[22px] font-bold text-neutral-900">
              {form.authorityNeeded.legend}
            </legend>
            <div className="mt-4 flex flex-col items-start gap-4 tablet:flex-row tablet:gap-8">
              {form.authorityNeeded.options.map((option) => (
                <Checkbox
                  key={option}
                  name={AUTHORITY}
                  label={option}
                  checked={authority.includes(option)}
                  invalid={Boolean(errors[AUTHORITY])}
                  onChange={(checked) => toggleAuthority(option, checked)}
                />
              ))}
            </div>
            {errors[AUTHORITY] && (
              <p id="authority-error" className="mt-2 text-100 leading-4 text-error">
                {errors[AUTHORITY]}
              </p>
            )}
          </fieldset>

          <p className="text-200 leading-5 text-neutral-1000">{form.consent}</p>

          {/* aria-disabled rather than disabled, so the button keeps
              keyboard focus while the request runs. */}
          <Button
            type="submit"
            variant="submit"
            aria-disabled={phase !== "editing" || undefined}
            className="w-full aria-disabled:cursor-wait aria-disabled:hover:bg-primary-500"
          >
            {phase === "editing" ? (
              form.submitLabel
            ) : (
              <>
                <LaneLoader />
                <span className="sr-only">Submitting</span>
              </>
            )}
          </Button>
        </form>
        )}
        </div>
      </div>
    </section>
  );
}

/*
  Loader for the Submit button, themed on a freight lane: three stops on a
  route, with a bright "load" travelling from origin to destination and
  each stop lighting up as it passes. White on the button's blue. With
  reduced motion the load doesn't travel; the stops only pulse.
  Keyframes are in globals.css.
*/
function LaneLoader() {
  return (
    <svg viewBox="0 0 72 16" className="lane-loader h-4 w-18" aria-hidden="true" focusable="false">
      <line x1="6" y1="8" x2="66" y2="8" className="stroke-neutral-000/35" strokeWidth="2.5" strokeLinecap="round" />
      {/* pathLength 48 normalizes the route so the timing in globals.css
          doesn't depend on the drawn size. */}
      <line
        x1="6" y1="8" x2="66" y2="8"
        className="lane-load stroke-neutral-000"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={48}
      />
      {[6, 36, 66].map((cx) => (
        <circle key={cx} cx={cx} cy="8" r="3.5" className="lane-stop fill-neutral-000" />
      ))}
    </svg>
  );
}

/*
  Shown in place of the form after a successful submit. The ring draws
  itself in the page's button gradient ("Gradient/Blue 5"), then the check,
  then the text rises in. The heading takes focus so screen readers
  announce it.
*/
function Thanks({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="flex flex-col items-center py-2 text-center">
      <svg viewBox="0 0 48 48" className="thanks-mark size-14" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="thanks-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "var(--color-primary-500)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-gradient-blue-end)" }} />
          </linearGradient>
        </defs>
        <circle
          cx="24" cy="24" r="22"
          fill="none"
          stroke="url(#thanks-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          transform="rotate(-90 24 24)"
          className="thanks-ring"
        />
        <path
          d="m15 24.5 6 6 12-13"
          fill="none"
          className="thanks-check stroke-primary-500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
        />
      </svg>
      <h3
        tabIndex={-1}
        className="thanks-text mt-6 text-400 leading-6 font-black text-neutral-1000 outline-none"
      >
        Thanks for your submission!
      </h3>
      <p className="thanks-text mt-2 text-300 leading-[22px] text-neutral-1000 [animation-delay:0.9s]">
        Our team will be in touch soon to help you get your authority.
      </p>
    </div>
  );
}

function Field({
  field,
  value,
  error,
  onChange,
  onBlur,
}: {
  field: FormField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const id = `field-${field.name}`;
  const errorId = `${id}-error`;
  const floated = value !== "";

  const control =
    "peer h-14 w-full rounded-default border bg-neutral-000 px-4 text-300 leading-[22px] text-neutral-1000 outline-none " +
    "transition-colors duration-150 focus:ring-1 focus:ring-inset " +
    (error
      ? "border-error focus:ring-error"
      : "border-neutral-400 hover:border-neutral-1000 focus:border-primary-500 focus:ring-primary-500");

  const shared = {
    id,
    name: field.name,
    value,
    required: field.required,
    autoComplete: autoComplete[field.name],
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onBlur,
  } as const;

  return (
    <div>
      <div className="relative">
        {field.type === "select" ? (
          <>
            <select
              {...shared}
              onChange={(e) => onChange(e.target.value)}
              className={`${control} cursor-pointer appearance-none pr-12`}
            >
              <option value="" />
              {(selectOptions[field.name] ?? []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ArrowDropDownIcon className="pointer-events-none absolute top-4 right-4 size-6 text-neutral-500" />
          </>
        ) : (
          <input
            {...shared}
            type={field.type}
            inputMode={field.type === "tel" ? "tel" : undefined}
            onChange={(e) => onChange(e.target.value)}
            className={control}
          />
        )}
        <label
          htmlFor={id}
          className={
            "pointer-events-none absolute left-4 transition-all duration-150 " +
            (floated
              ? "top-0 -translate-x-0.5 -translate-y-1/2 bg-neutral-000 px-0.5 text-100 leading-4 "
              : "top-[17px] text-300 leading-[22px] ") +
            (error
              ? "text-error"
              : floated
                ? "text-neutral-500 peer-focus:text-primary-500"
                : "text-neutral-500")
          }
        >
          {field.label}
          {field.required && <span className="sr-only"> (required)</span>}
        </label>
      </div>
      {error && (
        <p id={errorId} className="pt-0.5 text-100 leading-4 text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function Checkbox({
  name,
  label,
  checked,
  invalid,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  invalid: boolean;
  onChange: (checked: boolean) => void;
}) {
  // Native checkbox restyled to the "Checkbox Atom" component: 16px, 4px
  // radius, 2px border; filled with a white check when selected. The
  // "Checkbox Error" variant swaps the border and fill to red.
  return (
    <label className="flex cursor-pointer items-center gap-2 text-200 leading-5 text-neutral-1000">
      <span className="relative flex size-4 shrink-0">
        <input
          type="checkbox"
          name={name}
          value={label}
          checked={checked}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.checked)}
          className={
            "peer size-4 cursor-pointer appearance-none rounded-default border-2 transition-colors duration-150 " +
            "focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200 " +
            (invalid
              ? "border-error checked:bg-error"
              : "border-neutral-500 hover:border-neutral-400 checked:border-primary-500 checked:bg-primary-500 " +
                "checked:hover:border-primary-400 checked:hover:bg-primary-400 checked:active:border-primary-700 checked:active:bg-primary-700")
          }
        />
        <CheckIcon className="pointer-events-none absolute inset-0 hidden size-4 text-neutral-000 peer-checked:block" />
      </span>
      {label}
    </label>
  );
}
