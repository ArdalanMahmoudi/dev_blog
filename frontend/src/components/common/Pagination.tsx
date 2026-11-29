"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { usePagination } from "@/hooks/usePagination";

type PaginationDemoProps = {
  posts: Parameters<typeof usePagination>[0]["posts"];
};

export function PaginationDemo({ posts }: PaginationDemoProps) {
  const { nextPage, prevPage, currentPage } = usePagination({
    posts,
  });

  return (
    <Pagination className="md:mt-8 w-full mb-8 md:mb-0">
      <PaginationContent className="flex-wrap justify-center gap-1 sm:gap-2">
        <PaginationItem>
          <PaginationPrevious
            onClick={prevPage}
            className="cursor-pointer"
          />
        </PaginationItem>

        <PaginationItem>
          <PaginationLink
            isActive
            className="border border-border"
          >
            {currentPage}
          </PaginationLink>
        </PaginationItem>

        <PaginationItem>
          <PaginationNext
            onClick={nextPage}
            className="cursor-pointer"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}