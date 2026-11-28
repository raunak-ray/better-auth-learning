"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", name: "Home" },
  { href: "/auth/login", name: "Login" },
  { href: "/auth/register", name: "Register" },
  { href: "/dashboard", name: "Dashboard" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <NavigationMenu className="rounded-full bg-white/10 px-4 py-3">
      <NavigationMenuList className="flex gap-2">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink
                render={<Link href={link.href} />}
                data-active={isActive}
                className="
                  rounded-full px-4 py-2 text-sm
                  text-white bg-transparent
                  transition-colors duration-200
                  hover:bg-white/90 hover:text-black
                  data-[active=true]:bg-white
                  data-[active=true]:text-black
                "
              >
                {link.name}
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
