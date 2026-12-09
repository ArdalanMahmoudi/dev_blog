"use client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

function AdminBreadcrumb() {
  const pathName = usePathname();

  const routes = {
    admin: "Dashboard",
    posts: "Posts",
    categories: "Categories",
    users: "Users",
    settings: "Settings",
  };
  const segments = pathName.split("/").filter(Boolean);
  type RouteKey = keyof typeof routes;

  return (
    <div className="flex gap-1">
      {segments.map((s, idx) => {
        const href = "/" + segments.slice(0, idx + 1).join("/");
        const label = routes[s as RouteKey] ? routes[s as RouteKey] : s as RouteKey 
        return (
          <div key={idx} className="flex items-center gap-1">
            {segments.length - 1 > idx ? (
              <>
              <Link className="font-bold!" href={href}>{label}</Link>
              <ChevronRight className="size-4"/>
              </>

            ) : (
              <span className="text-muted-foreground text-sm truncate font-heading">
                {label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default AdminBreadcrumb;
