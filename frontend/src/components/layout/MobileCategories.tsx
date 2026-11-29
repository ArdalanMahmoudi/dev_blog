
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const categories = [
  { name: "All posts", href: "/categories" },
  { name: "Travel", href: "/categories/travel" },
  { name: "Food", href: "/categories/food" },
  { name: "Lifestyle", href: "/categories/lifestyle" },
  { name: "Adventure", href: "/categories/adventure" },
  { name: "Photography", href: "/categories/photography" },
  { name: "Business", href: "/categories/business" },
];

export default function MobileCategories() {
  const [isOpen, setIsOpen] = useState(false);

  return (
<>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex uppercase font-mono w-full items-center gap-1  text-muted-foreground hover:text-accent-foreground"
      >
        Categories

        <ChevronDown
          className={`size-3 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul className="mb-2 w-full list-none bg-background p-4 shadow-[0_10px_30px_-10px_#0003]">
          {categories.map((category) => (
            <li key={category.name}>
              <Link
                href={category.href}
                className="block px-2 py-2 text-sm normal-case text-foreground transition-colors hover:text-primary"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    
        </>
  );
}
