import { authClient } from "@/lib/auth-client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Auth",
  description: "User logs in",
};

export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const headersList = await headers();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/get-session`,
    {
      headers: {
        Cookie: headersList.get("cookie") ?? "",
      },
      cache: "no-store",
    },
  );

  const data = await response.json();

  if (data !== null) {
    redirect("/dashboard");
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
