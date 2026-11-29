"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Container from "@/components/layout/Container";

const slides = [
  {
    title: "Seven Alpine Lakes You Can Reach by Train",
    description:
      "No car, no problem: seven clear mountain lakes with a station and a footpath at either end.",
    image: "/images/hero-1.avif",
    category: "Development",
  },
  {
    title: "Designing Better Digital Experiences",
    description: "Discover the principles behind great user experiences.",
    image: "/images/hero-2.avif",
    category: "Design",
  },
  {
    title: "Designing Better Digital Experiences",
    description: "Discover the principles behind great user experiences.",
    image: "/images/hero-3.avif",
    category: "Design",
  },
];

export function HeroSlider() {
  return (
    <Carousel opts={{ loop: true }} className="w-full">
      <CarouselContent className="ml-0">
        {slides.map((slide, index) => (
          <CarouselItem key={index} className="basis-full pl-0">
            <section className="group relative h-[320px] w-full overflow-hidden sm:h-[400px] md:h-[460px] lg:h-[520px]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/50 transition-colors duration-300 group-hover:bg-foreground/75" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <Container className="px-10! sm:px-16! md:px-20! lg:px-24!">
                  <Link href="/">
                    <div className="w-full sm:max-w-[80%] md:w-1/2">
                      <span className="mb-3 inline-block rounded-md bg-blue-600 px-3 py-1 text-xs text-primary-foreground sm:mb-4 sm:text-sm">
                        {slide.category}
                      </span>

                      <h3 className="mb-3 max-w-3xl font-heading text-xl font-bold leading-snug text-white sm:mb-4 sm:text-2xl md:text-3xl lg:text-4xl">
                        {slide.title}
                      </h3>

                      <p className="max-w-xl font-mono text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
                        {slide.description}
                      </p>
                    </div>
                  </Link>
                </Container>
              </div>
            </section>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-2 size-8 border-0 bg-transparent! text-background shadow-none hover:bg-background! hover:text-foreground sm:left-4 sm:size-10 md:left-8 [&_svg]:size-4 sm:[&_svg]:size-5" />

      <CarouselNext className="right-2 size-8 border-0 bg-transparent! text-background shadow-none hover:bg-background! hover:text-foreground sm:right-4 sm:size-10 md:right-8 [&_svg]:size-4 sm:[&_svg]:size-5" />
    </Carousel>
  );
}