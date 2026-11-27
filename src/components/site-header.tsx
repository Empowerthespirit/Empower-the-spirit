"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { nav, org } from "@/lib/site";
import { cn } from "cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-[#fdfcf0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:h-[4.5rem] md:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="Empower the Spirit"
            width={180}
            height={72}
            priority
            className="h-11 w-auto md:h-12"
          />
          <span className="hidden text-[0.68rem] leading-tight tracking-[0.14em] text-muted-foreground uppercase sm:block">
            of a Woman
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2.5 py-2 text-sm text-foreground/80 hover:bg-accent hover:text-foreground",
                  active && "bg-accent text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/donate"
            className={buttonVariants({
              className: "h-10 px-3.5 text-sm md:h-11 md:px-4 md:text-base",
            })}
          >
            Donate
          </Link>
          <Sheet
            open={open}
            onOpenChange={(next) => setOpenPath(next ? pathname : null)}
          >
            <Button
              variant="outline"
              size="icon"
              className="size-10 bg-card lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpenPath(pathname)}
            >
              <Menu />
            </Button>
            <SheetContent side="right" className="w-full max-w-xs bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-xl">
                  {org.name}
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-2" aria-label="Mobile">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-border px-2 py-3.5 text-lg"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/donate" className="px-2 py-3.5 text-lg text-primary">
                  Donate
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
