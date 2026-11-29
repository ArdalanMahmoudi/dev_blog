import React from "react";
import Container from "./Container";
import Link from "next/link";
import { Search } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

function TopBar() {
  return (
    <div className="bg-secondary-foreground py-2.5 text-primary-foreground">
      <Container>
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex shrink-0 items-center gap-3 md:gap-6 md:px-3.5">
            <Link href={"/"} aria-label="X">
              <SiX />
            </Link>
            <Link href={"/"} aria-label="Facebook">
              <SiFacebook />
            </Link>
            <Link href={"/"} aria-label="Instagram">
              <SiInstagram />
            </Link>
            <Link href={"/"} aria-label="YouTube">
              <SiYoutube />
            </Link>
          </div>

          {/* SearchBox */}
          <form
            action="#"
            className="relative w-full min-w-0 max-w-48 text-sm text-foreground sm:max-w-64 md:max-w-75 md:text-lg"
          >
            <input
              type="search"
              className="w-full min-w-0 bg-muted-foreground py-1 pl-3.5 pr-8 font-mono text-sm text-background"
              placeholder="Search posts..."
              autoComplete="off"
              aria-label="Search posts"
            />
            <Search
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-background"
              size={15}
            />
          </form>
        </div>
      </Container>
    </div>
  );
}

export default TopBar;