"use client"
import { useState } from "react";


export function usePagination({
  posts,
}) {
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const start = (currentPage - 1) * itemsPerPage;
  const end = currentPage * itemsPerPage;
  const showPosts = posts.slice(start, end);
  const totalPage = Math.ceil(posts.length / itemsPerPage);
  const nextPage = () => {
    setCurrentPage((prev) => {
      if (prev >= totalPage) {
        return prev;
      }

      return prev + 1;
    });
  };
  const prevPage = () => {
    setCurrentPage((prev) => {
      if (prev <= 1) {
        return prev;
      }
      return prev - 1;
    });
  };

  return {
    prevPage,
    nextPage,
    showPosts,
    currentPage,
    totalPage
  };
}
