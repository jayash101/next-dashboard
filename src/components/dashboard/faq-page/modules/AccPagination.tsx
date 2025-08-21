"use client";

import { Button } from "@/components/ui/button";
import { AccPaginationProps } from "@/types/faq";
import React from "react";

const AccPagination = ({
  pageNumbers,
  setPageNumbers,
  faq,
}: AccPaginationProps) => {
  const handleFaqNavigation = (id: number) => {
    if (id === 1) {
      setPageNumbers((prev) => ({
        start: prev.start - 5,
        end: prev.end - 5,
      }));
    }

    if (id === 2) {
      setPageNumbers((prev) => ({
        start: prev.start + 5,
        end: prev.end + 5,
      }));
    }
  };

  return (
    <section className="flex flex-col gap-4">
      <section className="flex gap-2 justify-end items-center text-sm">
        <span className="dark:text-sky-300 text-purple-600 font-medium">
          Current Page
        </span>

        <span className="p-1 px-4 border rounded dark:bg-sky-400 bg-purple-600 text-white">
          {pageNumbers.start / 5 + 1}
        </span>
      </section>

      <section className="flex gap-2 justify-end">
        {[1, 2].map((item) => (
          <Button
            key={item}
            variant="default"
            className="dark:bg-slate-700 bg-purple-600 text-white p-2 rounded text-sm cursor-pointer select-none"
            onClick={() => handleFaqNavigation(item)}
            disabled={
              (pageNumbers.start === 0 &&
                pageNumbers.end === 5 &&
                item === 1) ||
              (pageNumbers.start === faq.length - 5 &&
                pageNumbers.end === faq.length &&
                item === 2)
            }
          >
            {item === 1 ? "Prev" : "Next"}
          </Button>
        ))}
      </section>
    </section>
  );
};

export default AccPagination;
