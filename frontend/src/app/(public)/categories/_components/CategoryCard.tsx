import { Category } from "@/types";
import Link from "next/link";
import React from "react";

function CategoryCard({ category }: { category: Category }) {
  console.log(category);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="w-full flex flex-col gap-3 p-4 border border-border relative cursor-pointer top-0 hover:-top-1 hover:shadow-[0_3px_30px_-2px_#0003]! transition-all duration-300 ease-in-out"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg text-primary">{category.name}</h3>
        <span className="text-sm font-mono text-muted-foreground">
          {category.count}
        </span>
      </div>
      <div className="w-full text-sm text-end font-mono text-muted-foreground underline">
        View posts
      </div>
    </Link>
  );
}

export default CategoryCard;
