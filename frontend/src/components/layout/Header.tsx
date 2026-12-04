import React from "react";
import TopBar from "./TopBar";
import Container from "./Container";
import Link from "next/link";
import { NavDropdown } from "./DropdownMenu";
import ActiveLink from "../common/ActiveLink";
import { MobileHeader } from "./MobileHeader";
import { Category } from "@/types";

function Header({categories}:{categories:Category[]}) {
  return (
    <header>
      <TopBar />
      {/* Logo */}
      <Container>
        <div className="pt-12 grid grid-cols-12">
          <div className="relative mb-4 md:mb-0 col-span-12 flex  items-center md:justify-center text-center px-3.5">
            {/* Navbar-Mobile */}
            <MobileHeader/>
            <p className="md:mb-2 mx-auto">
              <Link
                href={"/"}
                className="text-foreground font-heading text-4xl md:text-[90px] "
              >
                Blogify
              </Link>
            </p>
          </div>
        </div>
      </Container>
      {/* Navbar-Desktop */}
      <nav className="hidden md:block">
        <Container>
          <div className="border-b border-border flex basis-auto pb-6">
            <ul className="mx-auto! flex  list-none uppercase font-mono text-lg ">
              <li className="leading-[1.9]">
                <ActiveLink
                  activeClassName="text-primary!"
                  href={"/"}
                  className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
                >
                  Home
                </ActiveLink>
              </li>
              <li className="leading-[1.9]">
                <ActiveLink
                  activeClassName="text-primary!"
                  href={"/categories/travel"}
                  className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
                >
                  Travel
                </ActiveLink>
              </li>
              <li className="leading-[1.9]">
                <NavDropdown categories={categories}/>
              </li>
              <li className="leading-[1.9]">
                <ActiveLink
                  activeClassName="text-primary"
                  href={"/about"}
                  className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
                >
                  About
                </ActiveLink>
              </li>
              <li className="leading-[1.9]">
                <ActiveLink
                  activeClassName="text-primary"
                  href={"/contact"}
                  className="text-muted-foreground hover:text-accent-foreground px-2 py-7"
                >
                  Contact
                </ActiveLink>
              </li>
            </ul>
          </div>
        </Container>
      </nav>
    </header>
  );
}

export default Header;
