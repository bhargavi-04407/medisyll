"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { BookOpen, Puzzle, Bot, Trophy } from "lucide-react";
import Link from "next/link";
import { SidebarHeader, SidebarTrigger } from "./ui/sidebar";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Syllabus", icon: BookOpen },
  { href: "/quiz", label: "Quiz Arena", icon: Puzzle },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/assistant", label: "Assistant", icon: Bot },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="h-14 justify-between">
        <h1 className="font-headline text-lg">MediLexica</h1>
        <SidebarTrigger className="hidden" />
      </SidebarHeader>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === link.href}
              tooltip={link.label}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <ThemeToggle />
      </SidebarFooter>
    </>
  );
}
