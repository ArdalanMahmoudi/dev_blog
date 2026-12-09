import Link from "next/link";
import {
  FilePlus2,
  FolderPlus,
  FileText,
  FolderOpen,
  ArrowUpRight,
} from "lucide-react";

const actions = [
  {
    title: "Create New Post",
    description: "Write and publish a new article",
    href: "/admin/posts/new",
    icon: FilePlus2,
  },
  {
    title: "Add New Category",
    description: "Create a content category",
    href: "/admin/categories/new",
    icon: FolderPlus,
  },
  {
    title: "Manage Posts",
    description: "Edit or manage your articles",
    href: "/admin/posts",
    icon: FileText,
  },
  {
    title: "Manage Categories",
    description: "Organize your categories",
    href: "/admin/categories",
    icon: FolderOpen,
  },
];

function QuickActions() {
  return (
    <div className="h-full rounded-xl border border-border/70 bg-card p-5 shadow-sm">

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-base font-semibold tracking-tight">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Common management tasks.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all duration-200 hover:border-border hover:bg-muted/50"
            >
              {/* Icon */}
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-4.5" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-medium transition-colors group-hover:text-primary">
                  {action.title}
                </h3>

                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>

              {/* Arrow */}
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;