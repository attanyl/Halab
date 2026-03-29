"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const productShellRoutes = ["/dashboard", "/progress-map", "/classroom", "/community"];

function isProductShellRoute(pathname: string) {
  return productShellRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function LayoutChrome({
  children,
  header,
  footer,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const useProductShell = isProductShellRoute(pathname);

  return (
    <>
      {!useProductShell ? header : null}
      <main className={useProductShell ? "min-h-screen" : "min-h-[calc(100vh-140px)]"}>{children}</main>
      {!useProductShell ? footer : null}
    </>
  );
}
