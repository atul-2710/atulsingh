"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { portfolioNavigation, siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

function NavigationLinks({
  pathname,
  mobile = false,
  onSelect,
}: {
  pathname: string;
  mobile?: boolean;
  onSelect?: () => void;
}) {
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
                  "block rounded-md px-2.5 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  active ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  mobile && "min-h-11 content-center px-3",
                )}
              >
                {item.label}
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

  function closeMenu() {
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  }

  return (
    <details
      ref={detailsRef}
      className="group relative xl:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && detailsRef.current?.open) {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <summary
        ref={summaryRef}
        className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-border px-3 text-sm font-medium [&::-webkit-details-marker]:hidden"
      >
        Menu
        <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
      </summary>
      <div className="absolute top-full right-0 z-40 mt-2 max-h-[70svh] w-64 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg">
        <nav aria-label="Mobile primary navigation">
          <NavigationLinks pathname={pathname} mobile onSelect={closeMenu} />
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
    <header className="relative z-30 border-b border-border bg-background text-foreground">
      <PageContainer className="flex min-h-16 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={`${siteConfig.name} — Home`}
          aria-current={pathname === "/" ? "page" : undefined}
          className="shrink-0 rounded-md text-xl font-bold tracking-tight"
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
