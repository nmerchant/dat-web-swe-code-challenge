import type { SVGProps } from "react";

/*
  The Figma file uses Material icons (its layers are named after them, e.g.
  "AccountBalanceSolid"). The paths are inlined here instead of installing
  an icon package, since the page only needs a couple of them. They are
  decorative (the text next to them carries the meaning), so they are
  hidden from screen readers.
*/

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BankIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10v7h3v-7zm6 0v7h3v-7zM2 22h19v-3H2zm14-12v7h3v-7zm-4.5-9L2 6v2h19V6z" />
    </Icon>
  );
}
