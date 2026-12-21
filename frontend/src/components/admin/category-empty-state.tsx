import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CategoryEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border bg-muted/50">
        <FileText className="size-7 text-muted-foreground" />
      </div>

      <h3 className="text-lg font-semibold tracking-tight">No posts yet</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        You haven't created any posts yet. Start sharing your ideas with the
        world by creating your first post.
      </p>

      <Button
        render={
          <Link href="/admin/posts/new">
            <Plus className="mr-2 size-4" />
            Create your first post
          </Link>
        }
        className="mt-6"
      ></Button>
    </div>
  );
}
