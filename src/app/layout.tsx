import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tally — good things add up",
  description: "A thoughtful little bill splitter for the people you share life with.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
