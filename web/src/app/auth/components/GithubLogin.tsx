"use client";

import { Button } from "@/components/motion/button/base";
import { authClient } from "@/lib/auth-client";
import GithubIcon from "./GithubIcon";

export default function GithubLogin() {
  const handleGithubLogin = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: `${window.location.origin}/dashboard`,
      errorCallbackURL: `${window.location.origin}/auth/login`,
    });
  };

  return (
    <Button
      className="text-md border-white/10 bg-white/10 hover:bg-white/20 cursor-pointer"
      onClick={handleGithubLogin}
    >
      <GithubIcon className="h-4 w-4" />
      Github
    </Button>
  );
}
