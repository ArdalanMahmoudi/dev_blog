import Link from "next/link";
import React from "react";

function EmptyPosts() {
  return (
    <div className="felx flex-col items-center gap-3 rounded-lg border border-dashed py-16 text-center">
      <h2 className="text-lg font-heading">No posts yet</h2>
      <p className="text-sm text-muted-foreground font-mono">
        There are no posts in this category.
      </p>
      <Link href={"/posts"} className="text-sm font-mono underline">
        View all posts
      </Link>
    </div>
  );
}

export default EmptyPosts;
