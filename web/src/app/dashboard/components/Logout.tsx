"use client";

import { Button } from "@/components/motion/button/base";
import { authClient } from "@/lib/auth-client";
import { SquareArrowRightExit } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();
  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/auth/login");
  };
  return (
    <Button
      className="bg-red-800 rounded-md font-bold hover:bg-red-900 cursor-pointer"
      onClick={handleLogout}
    >
      Logout
      <SquareArrowRightExit className="w-5 h-4" />
    </Button>
  );
}
