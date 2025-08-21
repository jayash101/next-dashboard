import { AccordionContent, AccordionTrigger } from "@/components/ui/accordion";
import { AccordionItem } from "@radix-ui/react-accordion";
import {
  ArrowBigDown,
  ArrowBigRight,
  ArrowUpRightFromSquare,
  Cross,
  NonBinary,
  Plus,
  Star,
  StarIcon,
} from "lucide-react";
import React from "react";

const AccordionBody = ({
  value,
  title,
  content,
}: {
  value: string;
  title: string;
  content: string;
}) => {
  return (
    <AccordionItem
      value={value}
      className="py-2 px-4 rounded dark:from-sky-700 dark:to-sky-600 bg-gradient-to-tr from-purple-100 to-gray-200/60 text-purple-600 dark:text-white"
    >
      <AccordionTrigger className="cursor-pointer">
        <section className="flex gap-2 items-center">
          <StarIcon className="w-4 h-4 dark:text-sky-200" />

          {title}
        </section>
      </AccordionTrigger>

      <AccordionContent className="py-2 px-2 pl-4 rounded mb-2 dark:bg-sky-500 bg-violet-400 text-white">
        {content}
      </AccordionContent>
    </AccordionItem>
  );
};

export default AccordionBody;
