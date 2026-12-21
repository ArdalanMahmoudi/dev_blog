import AdminCategoryForm from "@/components/admin/admin-categoryform";
import React from "react";

function NewCategoryPage() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="xl:col-span-12 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Create New Categories
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Create and manage your blog article.
          </p>
        </div>
      </div>
      <div className="xl:col-span-12">
        {/* admin-category-form */}
        <AdminCategoryForm mode="create" />
      </div>
    </div>
  );
}

export default NewCategoryPage;
