"use client";

import type { Action } from "@/lib/content";
import Button from "@/components/Button";
import { type MenuLink, navVariant } from "@/components/DesktopNav";
import { MenuIcon, SearchIcon } from "@/components/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/*
  Phone navigation: the menu button opens a panel that slides in from the
  right (shadcn Sheet on Radix Dialog, so focus is trapped inside, Escape
  and the backdrop close it, and focus returns to the button). Links with
  items expand in place (Accordion); the rest are plain links. Choosing
  any link closes the panel. Login and Sign up sit at the bottom.
*/
const row = "text-400 leading-6 font-light transition-colors duration-300";

export default function MobileMenu({
  links,
  actions,
}: {
  links: MenuLink[];
  actions: Action[];
}) {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open menu"
        className="flex size-6 cursor-pointer items-center justify-center rounded-default text-neutral-050 focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200 tablet:hidden"
      >
        <MenuIcon className="size-6" />
      </SheetTrigger>

      <SheetContent side="right" className="w-[85vw] gap-0 overflow-y-auto pt-[76px]">
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <nav aria-label="Main" className="px-6">
          <Accordion type="multiple">
            {links.map((link) => {
              // Same as the desktop nav: the current link is white, the
              // others turn white on hover.
              const color = link.current
                ? "text-neutral-000"
                : "text-neutral-300 hover:text-neutral-000";
              return link.items?.length ? (
                <AccordionItem key={link.label} value={link.label}>
                  <AccordionTrigger className={`${row} ${color} data-[state=open]:text-neutral-000`}>
                    {link.label}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="pb-2">
                      {link.items.map((item) => (
                        <li key={item}>
                          <SheetClose asChild>
                            <a
                              href="#"
                              className="block rounded-default py-2 pl-4 text-300 leading-[22px] font-light text-neutral-300 transition-colors duration-300 hover:text-neutral-000 focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200"
                            >
                              {item}
                            </a>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <div key={link.label} className="border-b border-neutral-700">
                  <SheetClose asChild>
                    <a
                      href={link.href}
                      aria-current={link.current ? "page" : undefined}
                      className={`block rounded-default py-4 ${row} ${color} focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200`}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                </div>
              );
            })}
          </Accordion>

          <SheetClose asChild>
            <a
              href="#"
              className={`mt-2 flex items-center gap-2 rounded-default py-4 ${row} text-neutral-300 hover:text-neutral-000 focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200`}
            >
              <SearchIcon className="size-6" />
              Search
            </a>
          </SheetClose>
        </nav>

        <div className="mt-auto flex flex-col gap-4 p-6">
          {actions.map((action) => (
            <Button
              key={action.label}
              href={action.href}
              variant={navVariant(action)}
              size="md"
              className="w-full"
            >
              {action.label}
            </Button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
