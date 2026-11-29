import Container from "./Container";
import Image from "next/image";
import Link from "next/link";
import { Heart, MessagesSquare } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiX,
  SiYoutube,
} from "react-icons/si";

const latestPosts = [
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
  {
    title: "The Latte Ritual That Fixed My Mornings",
    date: "September 30, 2026",
    image: "/images/article_2.avif",
    href: "/",
  },
];

const quickLinks = [
  "About Us",
  "Travel",
  "Adventure",
  "All Posts",
  "Contact",
];

const socialLinks = [
  { name: "X", Icon: SiX },
  { name: "Facebook", Icon: SiFacebook },
  { name: "Instagram", Icon: SiInstagram },
  { name: "YouTube", Icon: SiYoutube },
];

function Footer() {
  return (
    <footer className="bg-secondary-foreground py-12 sm:py-16 lg:py-22.5">
      <Container>
        <div className="mb-12 grid min-w-0 grid-cols-12 gap-y-10 md:gap-x-8">
          {/* About Us */}
          <div className="col-span-12 min-w-0 md:col-span-5 lg:col-span-4">
            <h3 className="mb-6 font-heading text-sm uppercase tracking-widest text-background sm:mb-7.5">
              About us
            </h3>

            <div className="mb-4 w-full min-w-0">
              <Image
                src="/images/article_1.avif"
                className="block h-auto w-full max-w-full object-cover"
                width={1200}
                height={800}
                alt="Still mountain"
                sizes="(max-width: 767px) 100vw, 40vw"
              />
            </div>

            <p className="mb-4 font-mono text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
              Blogify is a small blog about slow travel, good coffee and
              everyday adventures.{" "}
              <Link href="/about" className="text-background underline">
                Read more about the author
              </Link>
            </p>
          </div>

          {/* Latest Posts + Links */}
          <div className="col-span-12 min-w-0 md:col-span-7 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <div className="grid grid-cols-12 gap-y-10 sm:gap-x-6">
              {/* Latest Posts */}
              <div className="col-span-12 min-w-0 sm:col-span-8 md:col-span-12 lg:col-span-8">
                <h3 className="mb-6 font-heading text-sm uppercase tracking-widest text-background sm:mb-7.5">
                  Latest Posts
                </h3>

                <ul>
                  {latestPosts.map((post, index) => (
                    <li
                      key={index}
                      className="mb-5 list-none border-b border-white/10 pb-5 last:mb-0"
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
                          className="size-16 shrink-0 object-cover min-[375px]:size-20 xl:size-24"
                        />

                        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                          <h4 className="w-full wrap-break-word font-heading text-sm text-primary-foreground min-[375px]:text-base xl:text-lg">
                            {post.title}
                          </h4>

                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground sm:text-xs">
                            <span>{post.date}</span>

                            <span aria-hidden="true">•</span>

                            <span className="flex shrink-0 items-center gap-1">
                              <MessagesSquare className="size-4" />
                              3
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links + Social */}
              <div className="col-span-12 grid min-w-0 grid-cols-2 content-start gap-x-4 gap-y-10 sm:col-span-4 sm:grid-cols-1 md:col-span-12 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                {/* Quick Links */}
                <div className="min-w-0">
                  <h3 className="mb-6 font-heading text-sm uppercase tracking-widest text-background sm:mb-7.5">
                    Quick Links
                  </h3>

                  <ul className="flex list-none flex-col gap-3 font-mono text-sm sm:text-base">
                    {quickLinks.map((item) => (
                      <li key={item}>
                        <Link
                          className="text-primary-foreground transition-colors duration-300 ease-in hover:text-muted-foreground"
                          href="/"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social */}
                <div className="min-w-0">
                  <h3 className="mb-6 font-heading text-sm uppercase tracking-widest text-background sm:mb-7.5">
                    Social
                  </h3>

                  <ul className="flex list-none flex-col gap-3 font-mono text-sm sm:text-base">
                    {socialLinks.map(({ name, Icon }) => (
                      <li key={name}>
                        <Link
                          className="flex items-center gap-3 text-primary-foreground transition-colors duration-300 ease-in hover:text-muted-foreground"
                          href="/"
                        >
                          <Icon className="size-4.5 shrink-0" />
                          {name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            This template is made with
            <Heart className="size-4 fill-red-600 stroke-red-600" />
            <Link href="/" className="text-primary-foreground underline">
              Ardalan
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;