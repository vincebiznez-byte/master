import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accounting Coding Lab",
  description: "Learn coding through real Accounts Payable workflows.",
  keywords: ["Accounts Payable", "AP training", "coding for finance", "invoice automation"]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
