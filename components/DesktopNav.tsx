"use client";

import type { Action, NavLink } from "@/lib/content";
import Button from "@/components/Button";
import { SearchIcon } from "@/components/icons";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export type MenuLink = NavLink & { items?: string[] };

/*
  Header links from 960 up. Links with items open a dropdown (shadcn
  Navigation Menu on Radix, which handles hover, keyboard and Escape, and
  uses disclosure semantics suited to site navigation rather than an app
  menu). The dropdown keeps the nav's dark surface and font, one step
  smaller, so it reads as part of the bar.

  The current page's link is near-white with aria-current; the others are
  neutral-300. On hover (and while a dropdown is open) a link turns
  near-white, bold and underlined, as the Figma nav component draws it:
  a 1px underline about 2px below the baseline.
*/
const linkType =
  "group/link text-300 leading-7 font-light desktop:text-400 desktop:leading-6 transition-colors duration-300";

// The label's bold width is reserved by a hidden bold copy (.nav-label in
// globals.css), so going bold on hover doesn't shift the other links.
const labelHover =
  "nav-label decoration-1 underline-offset-2 group-hover/link:font-bold group-hover/link:underline group-data-[state=open]/link:font-bold group-data-[state=open]/link:underline";

function Label({ text }: { text: string }) {
  return (
    <span className={labelHover} data-text={text}>
      {text}
    </span>
  );
}

export const navVariant = (action: Action) =>
  // The nav's Sign up is drawn solid; content.json calls it "primary".
  action.variant === "primary" ? "solid" : action.variant;

export default function DesktopNav({
  links,
  actions,
}: {
  links: MenuLink[];
  actions: Action[];
}) {
  return (
    <div className="hidden items-center gap-4 tablet:flex desktop:gap-12">
      <NavigationMenu viewport={false} aria-label="Main">
        <NavigationMenuList className="gap-4 desktop:gap-12">
          {links.map((link) => {
            const color = link.current
              ? "text-neutral-050"
              : "text-neutral-300 hover:text-neutral-050";
            return (
              <NavigationMenuItem key={link.label}>
                {link.items?.length ? (
                  <>
                    <NavigationMenuTrigger
                      className={`${linkType} ${color} data-[state=open]:text-neutral-050 [&>svg]:text-neutral-200`}
                    >
                      <Label text={link.label} />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="min-w-56 p-2">
                      <ul>
                        {link.items.map((item) => (
                          <li key={item}>
                            <NavigationMenuLink
                              href="#"
                              className="px-4 py-2 text-200 leading-5 font-light text-neutral-300 hover:bg-neutral-700 hover:text-neutral-050 desktop:text-300 desktop:leading-[22px]"
                            >
                              {item}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    href={link.href}
                    aria-current={link.current ? "page" : undefined}
                    className={`${linkType} ${color}`}
                  >
                    <Label text={link.label} />
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      <a
        href="#"
        aria-label="Search"
        className="flex size-6 items-center justify-center rounded-default text-neutral-300 transition-colors duration-300 hover:text-neutral-050 focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200"
      >
        <SearchIcon className="size-6" />
      </a>

      <div className="flex gap-4">
        {actions.map((action) => (
          <Button key={action.label} href={action.href} variant={navVariant(action)} size="md">
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
