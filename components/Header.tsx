import Image from "next/image";
import Link from "next/link";
import type { Content } from "@/lib/content";
import DesktopNav, { type MenuLink } from "@/components/DesktopNav";
import MobileMenu from "@/components/MobileMenu";
import logo from "@/public/images/dat-logo.svg";

/*
  Site header from the Figma "Nav Bar" component, pinned to the top of the
  screen (the prototype sets it to fix position when scrolling).

  1440: 64px tall, 48px side padding, 20/24 light links 48px apart.
  960: 64px tall, 24px padding, 16/28 light links 16px apart.
  Phone: 76px tall, 16px padding, logo and a menu button that opens a
  slide-out panel (MobileMenu).

  content.json flags Products, Solutions and Resources as having menus but
  gives no items, so each menu borrows the footer column with the same
  heading. Solutions has no matching column, so it renders as a plain link.
*/
export default function Header({
  nav,
  footerColumns,
}: {
  nav: Content["nav"];
  footerColumns: Content["footer"]["columns"];
}) {
  const links: MenuLink[] = nav.links.map((link) => ({
    ...link,
    items: link.hasMenu
      ? footerColumns.find((c) => c.heading === link.label)?.links
      : undefined,
  }));

  return (
    <header className="site-header sticky top-0 z-40 bg-surface-dark">
      <div className="flex h-[76px] items-center justify-between gap-6 px-4 tablet:h-16 tablet:gap-12 tablet:px-6 desktop:px-12">
        <Link
          href="/"
          className="shrink-0 rounded-default focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200"
        >
          <Image
            src={logo}
            alt="DAT Freight & Analytics home"
            preload
            className="h-[33px] w-auto tablet:h-[29px] desktop:h-[35px]"
          />
        </Link>
        <DesktopNav links={links} actions={nav.actions} />
        <MobileMenu links={links} actions={nav.actions} />
      </div>
    </header>
  );
}
