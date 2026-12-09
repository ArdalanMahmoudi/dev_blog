"use client";

import Link, { LinkProps } from "next/link";
import React, { PropsWithChildren } from "react";
import { usePathname } from "next/navigation";
import { cn } from "cn";

type ActiveLinkProps = Omit<LinkProps, "href"> & {
  href: string;
  className?: string;
  activeClassName?: string;
  exact: boolean;
};

const ActiveLink = ({
  href,
  children,
  activeClassName,
  className,
  exact = false,
  ...props
}: PropsWithChildren<ActiveLinkProps>) => {
  const pathname = usePathname();
  const isActive = exact
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cn(className, isActive && activeClassName)}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
};

export default ActiveLink;
