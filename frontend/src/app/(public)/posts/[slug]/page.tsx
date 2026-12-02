import SiteSection from "@/components/common/SiteSection";
import Sidebar from "@/components/layout/Sidebar";
import { getPostBySlug } from "@/lib/api";
import { MessagesSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import React from "react";
import { formatDate } from "@/lib/helper";
import { Post } from "@/types";
import { FormComment } from "./_components/CommentForm";

async function PostPage({ params }) {
  const { slug } = await params;
  const post: Post = await getPostBySlug(slug);

  return (
    <main>
      <SiteSection>
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-8">
            <Image
              className="mb-12! max-w-full h-auto aspect-auto"
              width={1920}
              height={1000}
              src={post.coverImage}
              alt="article image"
            />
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
            {/* Title */}
            <h1 className="mb-6 text-foreground font-heading text-4xl">
              {post.title}
            </h1>
            {/* categories */}
            <div className="flex gap-2">
              <Link
                href={`/categories/${post.category.slug}`}
                className="mb-3 inline-block rounded-md bg-zinc-600 px-3 py-1 text-xs text-primary-foreground sm:mb-4 sm:text-sm"
              >
                {post.category.name}
              </Link>
            </div>
            {/* content */}
            <div className="md:mt-8 prose lg:prose-xl dark:prose-invert flex flex-col font-mono text-lg text-muted-foreground gap-4">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>

            {/* comments */}
            <div className="pt-12">
              <h3 className="text-foreground text-3xl font-heading mb-12">
                6 Comments
              </h3>
              <ul className="flex flex-col gap-8">
                <li className="flex justify-start items-start w-full gap-8">
                  {/* comment-meta */}
                  <div>
                    <Image
                      src={"/"}
                      className="rounded-full size-12 border"
                      width={64}
                      height={64}
                      alt="avatar"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl text-foreground font-heading">
                      Mr Robot
                    </h4>
                    <div className="text-sm text-muted-foreground font-mono">
                      October 29, 2026 at 9:18pm
                    </div>
                    <p className="leading-8 text-accent-foreground font-mono my-4 text-lg">
                      Lovely write-up. The packing list alone is worth
                      bookmarking, and I would never have thought of a dry bag
                      for the train.
                    </p>
                    <p className="mb-4">
                      <Link
                        href={"/#respond"}
                        className="py-1.5 px-2.5 uppercase text-sm text-foreground bg-accent rounded-sm font-mono"
                      >
                        Reply
                      </Link>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Form-Comment */}
            <div id="respond" className="pt-12">
              <h3 className="text-foreground text-3xl font-heading mb-12">
                Leave a Comment
              </h3>
              <FormComment/>
            </div>
          </div>

          <Sidebar />
        </div>
      </SiteSection>
    </main>
  );
}

export default PostPage;
