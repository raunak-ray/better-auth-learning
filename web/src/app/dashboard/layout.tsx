import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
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

  const session = response.ok ? await response.json() : null;

  if (!session) {
    redirect("/auth/login");
  }

  return children;
}
