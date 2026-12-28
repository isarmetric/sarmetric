import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className ?? "site-shell min-h-screen text-foreground"}>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
