import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { ButtonVariant } from "@/lib/content";

/*
  Values come from the Figma "Button" component set: fully rounded
  (--radius-rounded), 36px tall, bold uppercase 10px text with 1.5px
  letter spacing and 16px line height. "submit" is the form's Submit,
  which uses a different component in the file: 12px text, 5% letter
  spacing, 22px line height.
*/

type Variant = ButtonVariant | "solid" | "submit";
type Size = "sm" | "md";

const base =
  "inline-flex h-9 items-center justify-center rounded-rounded font-bold uppercase " +
  // Colors (including both ends of the gradient) fade over 0.3s on hover and
  // press instead of switching instantly. The focus outline is left out so
  // it appears at once for keyboard users.
  "transition-[color,background-color,border-color,--tw-gradient-from,--tw-gradient-to] duration-300 cursor-pointer " +
  "focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200";

const variants: Record<Variant, string> = {
  // Default fill is the "Gradient/Blue 5" style the page's buttons use.
  // Hover and pressed are the component's solid states, reached by moving
  // both gradient ends to the same color so the change can fade.
  primary:
    "px-6 py-2 leading-4 tracking-[1.5px] bg-primary-500 bg-linear-to-r/srgb from-primary-500 to-gradient-blue-end text-neutral-050 " +
    "hover:from-primary-400 hover:to-primary-400 active:from-primary-700 active:to-primary-700",
  // The nav's "Sign up" is drawn plain primary-500, without the gradient.
  solid:
    "px-6 py-2 leading-4 tracking-[1.5px] bg-primary-500 text-neutral-050 " +
    "hover:bg-primary-400 active:bg-primary-700",
  outline:
    "px-6 py-2 leading-4 tracking-[1.5px] border border-neutral-050 text-neutral-050 " +
    "hover:border-primary-300 hover:text-primary-300 active:text-neutral-200 active:border-neutral-200",
  ghost:
    "py-2 leading-4 tracking-[1.5px] text-neutral-050 " +
    "hover:text-primary-300 active:text-neutral-200",
  submit:
    "px-6 py-1.5 leading-[22px] tracking-[0.05em] bg-primary-500 text-neutral-000 " +
    "hover:bg-primary-400 active:bg-primary-700",
};

// The nav uses 12px labels; every other design system button uses 10px.
const sizes: Record<Size, string> = {
  sm: "text-050",
  md: "text-100",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps> & { href: string };
type NativeButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: never };

export default function Button(props: LinkProps | NativeButtonProps) {
  const { variant = "primary", size, className, children, ...rest } = props;
  const textSize = sizes[size ?? (variant === "submit" ? "md" : "sm")];
  const classes = [base, variants[variant], textSize, className]
    .filter(Boolean)
    .join(" ");

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<"a">)}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonRest } =
    rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
