
export function PostCardSkeleton() {
  return (
    <div className="table w-full relative border border-border">
      {/* Cover Image */}
      <div className="w-50 table-cell align-middle">
        <div className="w-full aspect-760/1040 bg-muted animate-pulse" />
      </div>

      {/* Content */}
      <div className="p-8 table-cell align-middle border-l border-border">
        {/* Meta */}
        <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-3">
          {/* Author */}
          <div className="flex min-w-0 items-center gap-2">
            <div className="size-7 shrink-0 rounded-full bg-muted animate-pulse" />
            <div className="h-3 w-24 rounded bg-muted animate-pulse" />
          </div>

          <div className="size-1 rounded-full bg-muted animate-pulse" />

          {/* Date */}
          <div className="h-3 w-20 rounded bg-muted animate-pulse" />

          <div className="size-1 rounded-full bg-muted animate-pulse" />

          {/* Comments */}
          <div className="flex items-center gap-1">
            <div className="size-4 rounded bg-muted animate-pulse" />
            <div className="h-3 w-4 rounded bg-muted animate-pulse" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-3">
          <div className="h-6 w-full rounded bg-muted animate-pulse" />
          <div className="h-6 w-4/5 rounded bg-muted animate-pulse" />
        </div>
      </div>
    </div>
  );
}
