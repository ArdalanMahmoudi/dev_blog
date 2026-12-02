function PostCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-video w-full rounded-lg bg-muted" />
      <div className="mt-4 h-4 w-1/3 rounded bg-muted" />
      <div className="mt-3 h-6 w-3/4 rounded bg-muted" />
      <div className="mt-3 h-4 w-full rounded bg-muted" />
    </div>
  );
}

export function PostsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid ...">
      {Array.from({ length: count }, (_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}