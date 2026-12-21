"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Post } from "@/types";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { formatDate } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { MoreHorizontalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import PostsEmptyState from "./posts-empty-state";
import ConfirmDialog from "../common/ConfirmDialog";
import { deleteCover, deletePost } from "@/lib/actions/admin";
import { toast } from "../ui/toast";
import React from "react";

function PostsTable({ posts }: { posts: Post[] }) {
  const [isPending, setIsPending] = React.useState(false);
  const deletePostHandler = async (postId: number, coverImage:string | null) => {
    try {
      setIsPending(true);
      if (!postId) return;
      const result = await deletePost(postId);
      if (!result.success) {
        toast.add({
          title: "Error",
          description: result.error,
          type: "error",
        });
        setIsPending(false);
        return;
      }
      if (coverImage) {
        try {
          await deleteCover(coverImage)
        } catch  {
          console.error("cover delete failed");
        }
      }

      toast.add({
        title: "Post Deleted",
        description: "Your post has been deleted successfully.",
        type: "success",
      });

    } catch {
      toast.add({
        title: "Error",
        description: "Network Error",
        type: "error",
      });
    } finally {
      setIsPending(false);
    }
  };
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Post</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.length === 0 ? (
            <PostsEmptyState />
          ) : (
            posts.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={p.coverImage}
                        alt={p.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium">{p.title}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        /{p.slug}
                      </p>
                    </div>
                  </div>
                </TableCell>
                {/* Category */}
                <TableCell>{p.category.name}</TableCell>
                {/* Status */}
                <TableCell>
                  {p.published ? (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    >
                      Published
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-border bg-muted text-muted-foreground"
                    >
                      Draft
                    </Badge>
                  )}
                </TableCell>
                {/* Date */}
                <TableCell className="whitespace-nowrap">
                  {formatDate(p.publishedAt)}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="ghost" size="icon"></Button>}
                    >
                      <MoreHorizontalIcon className="size-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        render={<Link href={`/admin/posts/${p.id}/edit`} />}
                      >
                        <PencilIcon className="mr-2 size-4" />
                        Edit
                      </DropdownMenuItem>

                      <ConfirmDialog
                        title="Delete Post?"
                        description="Are you sure you want to delete this post? This action cannot be undone."
                        confirmText="Delete Post"
                        isPending={isPending}
                        onConfirm={() => deletePostHandler(p.id, p.coverImage)}
                      >
                        <Button
                          onSelect={(e) => e.preventDefault()}
                          className="text-destructive focus:text-destructive hover:text-destructive w-full flex justify-start bg-transparent focus:bg-destructive/10! hover:bg-destructive/10"
                        >
                          <Trash2Icon className="mr-2 size-4 " />
                          Delete
                        </Button>
                      </ConfirmDialog>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default PostsTable;
