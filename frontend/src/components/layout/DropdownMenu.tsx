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

export function NavDropdown() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger >
            <ActiveLink href={"/categories"} activeClassName="text-primary!" className="text-muted-foreground hover:text-accent-foreground uppercase font-mono text-lg leading-[1.9]  px-2 py-7">Categories</ActiveLink>
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="grid w-50 gap-2 p-3">
              <li>
                <NavigationMenuLink >
                  <Link href="/categories">
                    All posts
                  </Link>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink >
                  <Link href="/categories/technology">
                    Technology
                  </Link>
                </NavigationMenuLink>
              </li>

              <li>
                <NavigationMenuLink >
                  <Link href="/categories/programming">
                    Programming
                  </Link>
                </NavigationMenuLink>
              </li>

              <li>
                <NavigationMenuLink >
                  <Link href="/categories/design">
                    Design
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}