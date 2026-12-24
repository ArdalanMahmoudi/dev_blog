import AdminPostform from "@/components/admin/admin-postform";
import { Button } from "@/components/ui/button";
import { getPostAdminById } from "@/lib/api/admin";
import { getCategories } from "@/lib/api/public";


async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getPostAdminById(id);
  const categories = await getCategories();


  if (!result.success) {
    return (
      <div className="flex flex-col items-center gap-3 py-12">
        <h2 className="text-lg font-semibold">Failed to retrieve post</h2>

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

        <div className="flex items-center gap-2">
          <Button variant={"outline"}>Save Draft</Button>
          <Button variant={"default"}>Publish</Button>
        </div>
      </div>
      {/* admin-postform */}
      <div className="xl:col-span-12">
        <AdminPostform categories={categories} mode="edit" post={result.data} />
      </div>
    </div>
  );
}

export default EditPage;
