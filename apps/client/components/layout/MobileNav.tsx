"use client";

import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@workspace/ui/components/sheet";

import AuthSection from "./AuthSection";
import ThemeToggle from "../helper-components/ThemeToggle";
import CartButton from "./cart-button";

export default function MobileNav({ children }: { children: React.ReactNode }) {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="فتح قائمة التنقل"
        className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted md:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent side="inline-start">
        <nav className="flex flex-col gap-2">{children}</nav>
        <div className="mt-auto flex items-center gap-2">
          <CartButton />
          <AuthSection />
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}
