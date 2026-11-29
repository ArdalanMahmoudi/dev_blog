
import { MessagesSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function ArticleCard() {
  return (
    <div className="col-span-12 min-w-0 sm:col-span-6">
      <Link
        href="/"
        className="group relative top-0 block min-w-0 transition-all duration-300 ease-in hover:-top-1 hover:opacity-70 hover:shadow-[0_3px_50px_-2px_#0003]!"
      >
        <Image
          width={1200}
          height={800}
          className="h-auto w-full object-cover"
          src="/images/hero-1.avif"
          alt="Article image"
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
        />

        <div className="min-w-0 border border-t-0 border-border p-3 sm:p-5">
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
              <span className="truncate">Ardalan Mahmoudi</span>
            </span>

            <span aria-hidden="true">•</span>

            {/* Date */}
            <span className="whitespace-nowrap">Oct 7, 2026</span>

            <span aria-hidden="true">•</span>

            {/* Comments */}
            <span className="flex shrink-0 items-center gap-1">
              <MessagesSquare className="size-4" />
              3
            </span>
          </div>

          {/* Title */}
          <h3 className="wrap-break-word text-wrap font-heading text-lg text-foreground sm:text-xl">
            A Quiet Morning on the Lake Shore
          </h3>
        </div>
      </Link>
    </div>
  );
}

export default ArticleCard;
