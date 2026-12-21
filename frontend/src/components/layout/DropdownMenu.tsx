"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import Link from "next/link";
import ActiveLink from "../common/ActiveLink";
import { Category } from "@/types";

export function NavDropdown({ categories }: { categories: Category[] }) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            <ActiveLink
              href={"/categories"}
              activeClassName="text-primary!"
              className="text-muted-foreground hover:text-accent-foreground uppercase font-mono text-lg leading-[1.9]  px-2 py-7"
              exact={false}
            >
              Categories
            </ActiveLink>
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="grid w-50 gap-2 p-3">
              <li>
                <NavigationMenuLink>
                  <Link href="/posts">All posts</Link>
                </NavigationMenuLink>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <NavigationMenuLink>
                    <Link href={`/categories/${c.slug}`}>{c.name}</Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
