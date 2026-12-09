"use client";

import Link from "next/link";
import ActiveLink from "@/components/common/ActiveLink";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Users,
  Settings,
  Globe,
  ChevronRight,
  PanelsTopLeft,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Content Management",
    items: [
      {
        title: "Posts",
        href: "/admin/posts",
        icon: FileText,
      },
      {
        title: "Categories",
        href: "/admin/categories",
        icon: FolderOpen,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Users",
        href: "/admin/users",
        icon: Users,
      },
      {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

function AdminSidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-border bg-card">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <PanelsTopLeft className="size-5" />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight">
            Admin Panel
          </span>

          <span className="text-[11px] text-muted-foreground">
            Management System
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.title}>
            <h3 className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <ActiveLink
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                    activeClassName="is-active bg-primary/10 text-primary"
                  >
                    <Icon
                      className={cn(
                        "size-[18px] shrink-0 transition-colors",
                        "text-muted-foreground group-hover:text-foreground",
                        "group-[.is-active]:text-primary",
                      )}
                    />

                    <span>{item.title}</span>

                    <ChevronRight
                      className={cn(
                        "ml-auto size-4 opacity-0 transition-opacity",
                        "group-[.is-active]:opacity-100",
                      )}
                    />
                  </ActiveLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">

        {/* Visit Website */}
        <Link
          href="/"
          className="mb-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Globe className="size-[18px]" />
          <span>Visit Website</span>
        </Link>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            A
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Administrator
            </p>

            <p className="text-xs text-muted-foreground">
              Admin Account
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default AdminSidebar;