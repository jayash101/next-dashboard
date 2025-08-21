"use client";

import React, { useState } from "react";

import { FAQ as faq } from "@/utils/constant";
import { Accordion } from "@radix-ui/react-accordion";
import AccordionBody from "./modules/AccordionBody";
import AccPagination from "./modules/AccPagination";

const FaqPage = () => {
  const [pageNumbers, setPageNumbers] = useState({
    start: 0,
    end: 5,
  });

  return (
    <section className="flex flex-col gap-4 mt-8">
      <Accordion type="single" collapsible className="flex flex-col gap-2">
        {faq &&
          faq.length > 0 &&
          faq
            .slice(pageNumbers.start, pageNumbers.end)
            .map((f) => (
              <AccordionBody
                key={f.id}
                value={f.id}
                title={f.title}
                content={f.content}
              />
            ))}
      </Accordion>

      <AccPagination
        faq={faq}
        pageNumbers={pageNumbers}
        setPageNumbers={setPageNumbers}
      />
    </section>
  );
};

export default FaqPage;
