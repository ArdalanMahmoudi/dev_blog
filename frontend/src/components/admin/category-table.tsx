"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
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
import ConfirmDialog from "../common/ConfirmDialog";
import { deleteCategory } from "@/lib/actions/admin";
import { toast } from "../ui/toast";
import React from "react";
import { Category } from "@/types";
import CategoryEmptyState from "./category-empty-state";

function CategoryTable({ category }: { category: Category[] }) {
  const [isPending, setIsPending] = React.useState(false);
  const deleteCategoryHandler = async (catId: number) => {
    try {
      setIsPending(true);
      if (!catId) return;
      const result = await deleteCategory(catId);
      if (!result.success) {
        toast.add({
          title: "Error",
          description: result.error,
          type: "error",
        });
        setIsPending(false);
        return;
      }

      toast.add({
        title: "Category Deleted",
        description: "Your category has been deleted successfully.",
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
            <TableHead>Name</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {category.length === 0 ? (
            <CategoryEmptyState />
          ) : (
            category.map((c) => (
              <TableRow key={c.id}>
                <TableCell>
                  <div className="min-w-0">
                    <p className="font-medium">{c.name}</p>
                  </div>
                </TableCell>
                {/* Slug */}
                <TableCell>
                  <p className="truncate text-sm text-muted-foreground">
                    /{c.slug}
                  </p>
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
                        render={<Link href={`/admin/categories/${c.id}/edit`} />}
                      >
                        <PencilIcon className="mr-2 size-4" />
                        Edit
                      </DropdownMenuItem>

                      <ConfirmDialog
                        title="Delete Category?"
                        description="Are you sure you want to delete this category? This action cannot be undone."
                        confirmText="Delete Category"
                        isPending={isPending}
                        onConfirm={() => deleteCategoryHandler(c.id)}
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

export default CategoryTable;
