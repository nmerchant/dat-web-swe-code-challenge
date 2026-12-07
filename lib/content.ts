import "server-only";
import raw from "@/data/content.json";

/*
  data/content.json stands in for a CMS response. It is imported on the
  server and bundled at build time, so the browser never requests it and
  there is no cross-origin call to cause a CORS error. Swapping in a real
  CMS would mean replacing the import below with a server-side fetch; the
  types and the components that use them stay the same.
*/

export type ButtonVariant = "primary" | "outline" | "ghost";

export type Action = {
  label: string;
  href: string;
  variant: ButtonVariant;
};

export type NavLink = {
  label: string;
  href: string;
  hasMenu: boolean;
  current?: boolean;
};

export type Feature = {
  title: string;
  description: string;
};

export type Spotlight = {
  title: string;
  description: string;
  benefits: string[];
  mediaPosition: "left" | "right";
};

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select";
  required: boolean;
};

export type Content = {
  nav: {
    links: NavLink[];
    actions: Action[];
  };
  hero: {
    heading: string;
    subheading: string;
    callout: {
      heading: string;
      text: string;
      cta: { label: string; href: string };
    };
  };
  features: {
    heading: string;
    items: Feature[];
  };
  spotlights: Spotlight[];
  authorityForm: {
    id: string;
    heading: string;
    fields: FormField[];
    authorityNeeded: { legend: string; options: string[] };
    consent: string;
    submitLabel: string;
  };
  cta: {
    heading: string;
    text: string;
    actions: Action[];
  };
  footer: {
    columns: { heading: string; links: string[] }[];
    social: string[];
    appDownload: string;
    reviewHeading: string;
    legalLinks: string[];
    copyright: string;
  };
};

// JSON imports type string fields as plain `string`; the cast narrows
// fields like `variant` and `mediaPosition` to the values listed above.
export const content = raw as Content;
