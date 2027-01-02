"use client";

import { useEffect, useRef } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronDown } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

import { portfolioNavigation, siteConfig } from "@/lib/config/site";

import { cn } from "@/lib/utils";

type NavigationLinksProps = {
  pathname: string;
  mobile?: boolean;
  onSelect?: () => void;
};

function NavigationLinks({ pathname, mobile = false, onSelect }: NavigationLinksProps) {
  return (
    <ul className={cn("flex gap-1", mobile ? "flex-col" : "items-center")}>
      {portfolioNavigation
        .filter((item) => mobile || item.href !== "/")
        .map((item) => {
          const exact = pathname === item.href;

          const active = exact || (item.href !== "/" && pathname.startsWith(`${item.href}/`));

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={exact ? "page" : active ? "location" : undefined}
                onClick={onSelect}
                className={cn(
                  "flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium",
                  "hover:bg-accent hover:text-accent-foreground",
                  active ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  mobile && "justify-between px-3",
                )}
              >
                {item.label}

                {mobile && active && (
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                )}
              </Link>
            </li>
          );
        })}
    </ul>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const summaryRef = useRef<HTMLElement>(null);

  function closeMenu(restoreFocus = false) {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }

    if (restoreFocus) {
      summaryRef.current?.focus();
    }
  }

  useEffect(() => {
    function handleOutsidePointer(event: PointerEvent) {
      const details = detailsRef.current;

      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        const focusWasInside = details.contains(document.activeElement);

        closeMenu(focusWasInside);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointer);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, []);

  return (
    <details
      ref={detailsRef}
      className="group relative xl:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && detailsRef.current?.open) {
          event.preventDefault();

          closeMenu(true);
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
    >
      <summary
        ref={summaryRef}
        className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-accent [&::-webkit-details-marker]:hidden"
      >
        Menu
        <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
      </summary>

      <div className="absolute top-full right-0 z-40 mt-2 max-h-[calc(100dvh-5.5rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-xl border bg-popover p-3 text-popover-foreground shadow-xl">
        <nav aria-label="Mobile primary navigation">
          <NavigationLinks pathname={pathname} mobile onSelect={() => closeMenu(true)} />
        </nav>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs font-medium text-muted-foreground">Appearance</span>

          <ThemeSwitcher />
        </div>
      </div>
    </details>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/60 text-foreground backdrop-blur-xl">
      <PageContainer className="flex min-h-16 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={`${siteConfig.name} — Home`}
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex min-h-11 shrink-0 items-center rounded-md font-brush text-2xl"
        >
          AS<span className="text-brand">.</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden xl:block">
          <NavigationLinks pathname={pathname} />
        </nav>

        <div className="hidden xl:block">
          <ThemeSwitcher />
        </div>

        <MobileNavigation key={pathname} pathname={pathname} />
      </PageContainer>
    </header>
  );
}
