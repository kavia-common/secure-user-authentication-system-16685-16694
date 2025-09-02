import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "AuthApp",
  description: "Modern authentication UI",
  applicationName: "AuthApp",
  themeColor: "#ffffff",
  authors: [{ name: "AuthApp" }],
  keywords: ["auth", "login", "register", "profile"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        {children}
      </body>
    </html>
  );
}
