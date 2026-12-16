
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function PostsTableSkeleton() {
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
          {Array.from({ length: 5 }).map((_, index) => (
            <TableRow key={index}>
              {/* Post */}
              <TableCell>
                <div className="flex items-center gap-3">
                  <Skeleton className="size-12 shrink-0 rounded-md" />

                  <div className="min-w-0 space-y-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              </TableCell>

              {/* Category */}
              <TableCell>
                <Skeleton className="h-4 w-20" />
              </TableCell>

              {/* Status */}
              <TableCell>
                <Skeleton className="h-5 w-20 rounded-full" />
              </TableCell>

              {/* Date */}
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>

              {/* Action */}
              <TableCell className="text-right">
                <Skeleton className="ml-auto size-8 rounded-md" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="space-y-6 py-5 md:py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-4 w-40" />
        </div>

        <Skeleton className="h-5 w-20" />
      </div>

      {/* Table */}
      <PostsTableSkeleton />
    </div>
  );
}
