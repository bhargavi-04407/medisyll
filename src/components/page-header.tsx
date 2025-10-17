import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

type PageHeaderProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div>
            <h1 className="font-headline text-lg tracking-wide">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children && <div>{children}</div>}
    </header>
  );
}
