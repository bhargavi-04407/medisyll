"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { BookOpen, MessageCircle, Puzzle, Stethoscope, Trophy } from "lucide-react";
import Link from "next/link";
import { SidebarHeader, SidebarTrigger } from "./ui/sidebar";

const links = [
  { href: "/", label: "Syllabus", icon: BookOpen },
  { href: "/assistant", label: "Assistant", icon: MessageCircle },
  { href: "/quiz", label: "Quiz Arena", icon: Puzzle },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/avatar", label: "Avatar", icon: Stethoscope },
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
    </>
  );
}
