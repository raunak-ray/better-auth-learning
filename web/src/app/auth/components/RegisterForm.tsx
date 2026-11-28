"use client";

import { useState } from "react";
import { StatefulButton } from "@/components/motion/button/stateful";
import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
} from "@/components/motion/card";
import { Input } from "@/components/motion/input";
import { Eye, EyeClosed, Lock, Mail, User } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import GithubLogin from "./GithubLogin";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("All fields are required.");
      return;
    }

    try {
      setLoading(true);

      await authClient.signUp.email(
        {
          email,
          password,
          name,
        },
        {
          onSuccess: () => router.push("/dashboard"),
          onError: (ctx) => setError(ctx.error.message),
        },
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    label: "text-white",
    input: "text-white placeholder:text-white/40",
    leftIcon: "text-white/70",
    field: "border-white/15",
  };

  return (
    <Card className="bg-white/10 border-white/10 w-full">
      <CardHeader>
        <CardTitle className="text-white text-xl">Create an account</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            label="Name"
            value={name}
            onChange={setName}
            placeholder="John Doe"
            leftIcon={<User />}
            classNames={inputStyles}
          />

          <Input
            type="email"
            label="Email"
            value={email}
            onChange={setEmail}
            placeholder="john@gmail.com"
            leftIcon={<Mail />}
            classNames={inputStyles}
          />

          <Input
            type={showPassword ? "text" : "password"}
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="Enter your password"
            leftIcon={<Lock />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="grid size-11 place-items-center"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeClosed /> : <Eye />}
              </button>
            }
            classNames={{
              ...inputStyles,
              rightIcon: "text-white/60",
            }}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <StatefulButton
            type="submit"
            state={loading ? "loading" : "idle"}
            variant="primary"
            size="md"
            loadingText="Registering..."
            successText="Registered!"
            className="w-full bg-blue-800 hover:bg-blue-900 cursor-pointer"
          >
            Register
          </StatefulButton>
        </form>

        <div className="mt-2 flex flex-col gap-2">
          <h1 className="text-white text-center w-full font-bold">or</h1>
          <GithubLogin />
        </div>
      </CardContent>
    </Card>
  );
}
