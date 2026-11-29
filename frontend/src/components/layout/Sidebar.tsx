import Image from "next/image";
import Link from "next/link";
import {
  SiFacebook,
  SiInstagram,
  SiX,
  SiYoutube,
} from "react-icons/si";

const popularPosts = [
  {
    title: "The Latte Ritual That Fixed My Mornings",
    date: "September 30, 2026",
    image: "/images/article_2.avif",
    href: "/",
  },
  {
    title: "The Latte Ritual That Fixed My Mornings",
    date: "September 30, 2026",
    image: "/images/article_2.avif",
    href: "/",
  },
];

const categories = [
  { name: "Travel", count: 4, href: "/" },
  { name: "Lifestyle", count: 6, href: "/" },
  { name: "Technology", count: 3, href: "/" },
];

function Sidebar() {
  return (
    <aside className="col-span-12 w-full min-w-0 md:grid md:grid-cols-2 md:items-start md:gap-x-6 lg:col-span-4 lg:block lg:ps-4">
      {/* Author */}
      <div className="relative mb-10 w-full min-w-0 bg-background pt-10 text-sm sm:mb-14 sm:pt-12">
        <div className="relative border border-border bg-background p-4 sm:p-5">
          <Image
            src="/images/author.jpg"
            className="absolute left-1/2 top-0 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background object-cover shadow-[0_10px_30px_-10px_#0006]! sm:size-24"
            width={640}
            height={640}
            sizes="96px"
            alt="Portrait of the author"
          />

          <div className="mt-8 text-center">
            <h3 className="mb-2 wrap-break-word font-heading text-lg text-foreground sm:text-xl">
              Ardalan Mahmoudi
            </h3>

            <p className="mb-4 font-mono text-xs leading-loose text-muted-foreground min-[375px]:text-sm">
              Self-taught developer passionate about building web
              applications, exploring new technologies, and turning
              ideas into practical digital experiences.
            </p>

            <p className="mb-4">
              <Link
                href="/about"
                className="inline-block rounded-sm bg-primary px-4 py-2.5 font-mono text-sm text-background transition-opacity hover:opacity-80 sm:px-5"
              >
                Read my bio
              </Link>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-1">
              <Link
                href="/"
                aria-label="Facebook"
                className="p-2.5 transition-opacity hover:opacity-60"
              >
                <SiFacebook />
              </Link>

              <Link
                href="/"
                aria-label="X"
                className="p-2.5 transition-opacity hover:opacity-60"
              >
                <SiX />
              </Link>

              <Link
                href="/"
                aria-label="Instagram"
                className="p-2.5 transition-opacity hover:opacity-60"
              >
                <SiInstagram />
              </Link>

              <Link
                href="/"
                aria-label="YouTube"
                className="p-2.5 transition-opacity hover:opacity-60"
              >
                <SiYoutube />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Posts */}
      <section className="relative mb-10 w-full min-w-0 bg-background text-sm sm:mb-14 md:pt-12 lg:pt-0">
        <h3 className="mb-5 border-b border-border pb-4 font-heading text-lg text-foreground sm:mb-7 sm:pb-5">
          Popular Posts
        </h3>

        <ul>
          {popularPosts.map((post, index) => (
            <li
              key={index}
              className="mb-5 list-none border-b border-border pb-5 last:mb-0"
            >
              <Link
                href={post.href}
                className="flex min-w-0 items-start gap-3 sm:gap-4"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={800}
                  sizes="96px"
                  className="size-16 shrink-0 object-cover min-[375px]:size-20 sm:size-24 lg:size-20 xl:size-24"
                />

                <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 sm:gap-2">
                  <h4 className="w-full wrap-break-word font-heading text-sm min-[375px]:text-base sm:text-lg lg:text-base xl:text-lg">
                    {post.title}
                  </h4>

                  <span className="font-mono text-xs text-muted-foreground sm:text-sm lg:text-xs xl:text-sm">
                    {post.date}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Categories */}
      <section className="relative mb-10 w-full min-w-0 bg-background text-sm sm:mb-14 md:col-span-2">
        <h3 className="mb-5 border-b border-border pb-4 font-heading text-lg text-foreground sm:mb-7 sm:pb-5">
          Categories
        </h3>

        <ul>
          {categories.map((category) => (
            <li
              key={category.name}
              className="mb-5 list-none border-b border-border pb-5"
            >
              <Link
                href={category.href}
                className="flex min-w-0 items-center justify-between gap-4 font-mono"
              >
                <span className="min-w-0 wrap-break-word text-sm text-purple-700 min-[375px]:text-base">
                  {category.name}
                </span>

                <span className="shrink-0 text-muted-foreground">
                  ({category.count})
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

export default Sidebar;