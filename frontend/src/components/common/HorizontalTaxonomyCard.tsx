import { formatDate } from "@/lib/utils";
import { PostCardProp } from "@/types";
import { MessagesSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function HorizontalTaxonomyCard({ post }: { post: PostCardProp }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="table w-full relative top-0 hover:-top-1 hover:shadow-[0_3px_50px_-2px_#0003]! transition-all duration-100 ease-in"
    >
      <div className="relative w-50 table-cell overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="200px"
          className="object-cover object-center"
        />
      </div>
      <span className="p-8 border border-border table-cell">
        {/* Meta */}
        <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-3 font-mono text-[11px] text-muted-foreground sm:text-sm">
          {/* Author */}
          <span className="flex min-w-0 items-center gap-2">
            <Image
              className="size-7 shrink-0 rounded-full object-cover"
              src="/images/author.jpg"
              width={60}
              height={60}
              alt="Author"
            />
            <span className="truncate">{post.author.name}</span>
          </span>
          <span aria-hidden="true">•</span>
          {/* Date */}
          <span className="whitespace-nowrap">
            {formatDate(post.publishedAt)}
          </span>
          <span aria-hidden="true">•</span>

          {/* Comments */}
          <span className="flex shrink-0 items-center gap-1">
            <MessagesSquare className="size-4" />3
          </span>
        </div>
        {/* title */}
        <h3 className="text-xl text-primary">{post.title}</h3>
      </span>
    </Link>
  );
}

export default HorizontalTaxonomyCard;
