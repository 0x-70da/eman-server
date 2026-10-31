import Link from "next/link";

import { getCategories } from "@/lib/categories";
import { navItems } from "@/config/nav-items";

import AuthSection from "./AuthSection";
import CategoryNav from "./CategoryNav";
import MobileNav from "./MobileNav";
import SiteLogo from "./SiteLogo";
import ThemeToggle from "../helper-components/ThemeToggle";
import CartButton from "./cart-button";

export default async function Header() {
  const categories = await getCategories();
  const links = navItems.map((item) => (
    <Link
      className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
      href={item.href}
      key={item.href}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 start-0 top-0 z-40 h-16 border-b border-border bg-background">
      <div className="container mx-auto flex h-16 items-center gap-3 px-4 sm:px-6">
        <SiteLogo />
        <MobileNav>
          <CategoryNav categories={categories} />
          {links}
        </MobileNav>
        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
          <CategoryNav categories={categories} />
          {links}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <CartButton />
          <div className="ms-auto hidden md:block">
            <AuthSection />
          </div>
        </div>
      </div>
    </header>
  );
}
