import PostsTable from "@/components/admin/posts-table";
import { Button } from "@/components/ui/button";
import { getPostsAdmin } from "@/lib/api/admin";
import { ArrowRight, PlusIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

async function PostsPage() {
  const result = await getPostsAdmin();
  if (!result.success) {
    return (
      <div className="flex flex-col items-center gap-3 py-12">
        <h2 className="text-lg font-semibold">Failed to retrieve posts</h2>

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
          <h2 className="text-2xl font-semibold tracking-tight">Posts</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Your latest blog posts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button render={<Link href="/admin/posts/new" />}>
            <PlusIcon className="size-4" />
            New Post
          </Button>
          <Link
            href="/admin/posts"
            className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            View All
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      {/* data-table */}
      <PostsTable posts={result.data} />
    </div>
  );
}

export default PostsPage;
