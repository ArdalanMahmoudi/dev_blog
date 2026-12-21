import AdminCategoryForm from "@/components/admin/admin-categoryform";
import { getCategoryById } from "@/lib/api/admin";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

async function EditPage({ params }) {
  const { id } = await params;
  const result = await getCategoryById(id);

  if (!result.success) {
    return (
      <div className="flex flex-col items-center gap-3 py-12">
        <h2 className="text-lg font-semibold">Failed to retrieve category</h2>

        <p className="text-sm text-muted-foreground">
          An issue occurred while retrieving information. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="xl:col-span-12 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Edit Post</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Edit and manage your blog article.
          </p>
        </div>

        <Link
          href="/admin/categories"
          className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          View All
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="xl:col-span-12">
        {/* admin-category-form */}
        <AdminCategoryForm mode="edit" category={result.data} />
      </div>
    </div>
  );
}

export default EditPage;
