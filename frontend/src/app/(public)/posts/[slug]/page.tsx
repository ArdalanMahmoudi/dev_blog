import { MessagesSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { formatDate } from "@/lib/utils";
import { Post } from "@/types";
import { FormComment } from "./_components/CommentForm";
import MainContent from "@/components/layout/MainContent";
import CommentList from "./_components/CommentList";
import { getPostBySlug } from "@/lib/api/public";

async function PostPage({ params }) {
  const { slug } = await params;
  const post: Post = await getPostBySlug(slug);

  return (
    <main>
      <MainContent>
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
        {/* Tags */}
        <div className="flex items-center font-mono">
          <p className="text-lg text-muted-foreground me-3">Tags:</p>
          {post.tags.map(t => (
            <Link key={t.id} href={`/tags/${t.slug}`} className="text-purple-600 mx-1">#{t.name}</Link>
          ))}
        </div>

        {/* comments */}
        <div className="lg:pt-24">
          <h3 className="text-foreground text-2xl font-heading mb-12">
            6 Comments
          </h3>
          <CommentList/>
        </div>

        {/* Form-Comment */}
        <div id="respond" className="pt-12">
          <h3 className="text-foreground text-2xl font-heading mb-12">
            Leave a Comment
          </h3>
          <FormComment />
        </div>
      </MainContent>
    </main>
  );
}

export default PostPage;
