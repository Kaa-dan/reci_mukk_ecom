"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/offers", label: "Offers" },
  { href: "/admin/storefront", label: "Storefront" },
];

export function AdminNav({ storeUrl }: { storeUrl?: string }) {
  const path = usePathname();
  const isOn = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  return (
    <nav className="no-scrollbar flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:overflow-visible md:px-3 md:pb-0">
      {nav.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={isOn(n.href) ? "page" : undefined}
          className="shrink-0 px-3 py-2.5 text-sm text-paper/75 hover:bg-paper/10 hover:text-paper aria-[current=page]:bg-paper/15 aria-[current=page]:text-paper md:py-2"
        >
          {n.label}
        </Link>
      ))}
      {storeUrl && (
        <a href={storeUrl} className="shrink-0 px-3 py-2.5 text-sm text-paper/55 hover:text-paper md:mt-4 md:py-2">View store ↗</a>
      )}
    </nav>
  );
}
