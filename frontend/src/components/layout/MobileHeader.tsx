import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import ActiveLink from "../common/ActiveLink";
import MobileCategories from "./MobileCategories";

export function MobileHeader() {
  return (
    <Sheet>
      <SheetTrigger
        className={"absolute md:hidden top-1/2 -translate-y-1/2"}
        render={
          <Button variant="outline">
            <Menu />
          </Button>
        }
      />

      <SheetContent
        side="top"
        showCloseButton={false}
        className="h-auto  overflow-y-auto"
      >
        <SheetClose className="absolute cursor-pointer right-4 top-4 rounded-sm opacity-70 hover:opacity-100">
          <X className="size-5" />
          <span className="sr-only">Close</span>
        </SheetClose>
        <ul className=" mx-auto overflow-y-auto flex w-full flex-col list-none font-mono text-lg uppercase">
          <li className="px-2 py-3">
            <ActiveLink
              activeClassName="text-primary!"
              href={"/"}
              className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
            >
              Home
            </ActiveLink>
          </li>
          <li className="px-2 py-3">
            <ActiveLink
              activeClassName="text-primary!"
              href={"/categories/travel"}
              className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
            >
              Travel
            </ActiveLink>
          </li>
          <li className="px-4 py-3">
            <MobileCategories />
          </li>
          <li className="px-2 py-3">
            <ActiveLink
              activeClassName="text-primary"
              href={"/about"}
              className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
            >
              About
            </ActiveLink>
          </li>
          <li className="px-2 py-3">
            <ActiveLink
              activeClassName="text-primary"
              href={"/contact"}
              className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
            >
              Contact
            </ActiveLink>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  );
}
