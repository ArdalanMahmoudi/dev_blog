import AdminPostform from "@/components/admin/admin-postform";
import PostDetails from "@/components/admin/post-details";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/api/public";


async function NewPostPage() {
  const categories = await getCategories();
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="xl:col-span-12 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Create New Post
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Create and manage your blog article.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant={"outline"}>Save Draft</Button>
          <Button variant={"default"}>Publish</Button>
        </div>
      </div>
      {/* admin-postform */}
      <div className="xl:col-span-12">
        <AdminPostform categories={categories} mode="create"  />
      </div>
    </div>
  );
}

export default NewPostPage;
