import { getCategories } from "@/lib/api/public";
import { Category } from "@/types";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

async function CategoryList() {
  const categories = await getCategories();
  if (!categories || categories.length === 0) {
    return notFound();
  }
  return (
    <ul>
      {categories.map((category: Category) => (
        <li
          key={category.id}
          className="mb-5 list-none border-b border-border pb-5"
        >
          <Link
            href={`/categories/${category.slug}`}
            className="flex min-w-0 items-center justify-between gap-4 font-mono"
          >
            <span className="min-w-0 wrap-break-word text-sm text-purple-700 min-[375px]:text-base">
              {category.name}
            </span>

            <span className="shrink-0 text-muted-foreground">
              ({category.count})
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CategoryList;
