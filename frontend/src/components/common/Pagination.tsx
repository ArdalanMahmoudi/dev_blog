"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { usePathname } from "next/navigation";

export function PaginationDemo({
  page,
  totalPage,
}: {
  page: number;
  totalPage: number;
}) {
  const basePath = usePathname();

  return (
    <Pagination className="md:mt-8 w-full mb-8 md:mb-0">
      <PaginationContent className="flex-wrap  justify-center w-full gap-1 sm:gap-8">
        <PaginationItem>
          {page <= 1 ? (
            <span className="pr-1.5 text-sm opacity-50">Previous</span>
          ) : (
            <PaginationPrevious
              href={`${basePath}/?page=${page - 1}`}
              className="cursor-pointer px-6 py-2 border border-border rounded-none"
            />
          )}
        </PaginationItem>
        <PaginationItem>
          {totalPage > 3 ? (
            <>
              {Array.from({ length: 3 }, (_, idx) => {
                const pageNumber = idx + 1;
                return (
                  <PaginationLink
                    key={pageNumber}
                    isActive={page === pageNumber}
                    href={`${basePath}/?page=${pageNumber}`}
                  >
                    {pageNumber}
                  </PaginationLink>
                );
              })}
              <span>...</span>
            </>
          ) : (
            Array.from({ length: totalPage }, (_, idx) => {
              const pageNumber = idx + 1;
              return (
                <PaginationLink
                  key={pageNumber}
                  isActive={page === pageNumber}
                  href={`${basePath}/?page=${pageNumber}`}
                >
                  {pageNumber}
                </PaginationLink>
              );
            })
          )}
        </PaginationItem>
        <PaginationItem>
          {page >= totalPage ? (
            <span className="pl-1.5 text-sm opacity-50">Next</span>
          ) : (
            <PaginationNext
              href={`${basePath}/?page=${page + 1}`}
              className="cursor-pointer px-6 py-2 border border-border rounded-none"
            />
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
