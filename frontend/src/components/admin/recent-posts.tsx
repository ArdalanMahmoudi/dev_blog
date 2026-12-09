import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    title: "Getting Started with Next.js",
    category: "Development",
    status: "Published",
    date: "Dec 07",
  },
  {
    title: "Understanding React Server Components",
    category: "React",
    status: "Draft",
    date: "Dec 06",
  },
  {
    title: "Modern CSS Techniques",
    category: "CSS",
    status: "Published",
    date: "Dec 05",
  },
  {
    title: "Working with TypeScript",
    category: "Development",
    status: "Published",
    date: "Dec 04",
  },
];

function RecentPosts() {
  return (
    <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
      <div className="overflow-x-auto">
        <Table className="min-w-150">
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="h-12 px-5 text-xs font-semibold uppercase tracking-wider">
                Title
              </TableHead>

              <TableHead className="text-center text-xs font-semibold uppercase tracking-wider">
                Category
              </TableHead>

              <TableHead className="text-center text-xs font-semibold uppercase tracking-wider">
                Status
              </TableHead>

              <TableHead className="text-right text-xs font-semibold uppercase tracking-wider">
                Date
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {posts.map((post, index) => (
              <TableRow
                key={post.title}
                className="group transition-colors hover:bg-muted/40"
              >
                <TableCell className="max-w-65 px-5 py-4">
                  <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                </TableCell>

                <TableCell className="text-center">
                  <Badge
                    variant="secondary"
                    className="font-normal"
                  >
                    {post.category}
                  </Badge>
                </TableCell>

                <TableCell className="text-center">
                  {post.status === "Published" ? (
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

                <TableCell className="px-5 text-right text-sm text-muted-foreground">
                  {post.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default RecentPosts;