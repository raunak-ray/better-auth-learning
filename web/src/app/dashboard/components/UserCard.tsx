"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

export default function UserCard() {
  const user = authClient.useSession();
  return (
    <Card className="bg-white/10 border-white/10">
      <CardHeader className="flex justify-between items-center">
        <CardTitle className="text-white">User</CardTitle>

        <div className="bg-blue-200/40 rounded-full p-2">
          <Image
            alt="image"
            src={user.data?.user.image || "/vercel.svg"}
            width={15}
            height={15}
          />
        </div>
      </CardHeader>
      <CardContent className="text-white -mt-5 space-y-2">
        <h2>Name: {user.data?.user.name}</h2>
        <p>Email: {user.data?.user.email}</p>
      </CardContent>
    </Card>
  );
}
