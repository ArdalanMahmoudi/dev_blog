import CategoryTable from "@/components/admin/category-table";
import { Button } from "@/components/ui/button";
import { getCategoriesAdmin } from "@/lib/api/admin";
import { ArrowRight, PlusIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

async function CategoriesPage() {
  const categories = await getCategoriesAdmin();
  if (!categories.success) {
    return (
      <div className="flex flex-col items-center gap-3 py-12">
        <h2 className="text-lg font-semibold">Failed to retrieve categories</h2>

        <p className="text-sm text-muted-foreground">
          An issue occurred while retrieving information. Please try again.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-6 py-5 md:py-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Categories</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Your latest blog category.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button render={<Link href="/admin/categories/new" />}>
            <PlusIcon className="size-4" />
            New Category
          </Button>
          
        </div>
      </div>
      {/* category-table */}
      <CategoryTable category={categories.data} />
    </div>
  );
}

export default CategoriesPage;
