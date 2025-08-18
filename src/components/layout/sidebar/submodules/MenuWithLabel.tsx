"use client";

import React from "react";

import IconTooltip from "./IconTooltip";

import { LucideMenuSquare } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const MenuWithLabel = ({
  label,
  menu,
  open,
}: {
  label?: string;
  menu: Array<{ id: string; menuLabel: string; link?: string | "" }>;
  open?: boolean;
}) => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <section className="flex flex-col gap-4">
      <div
        className={` dark:text-sky-300 text-violet-600 dark:font-medium font-semibold uppercase tracking-wide text-base w-56 py-1 border-b-2 dark:border-sky-300 border-violet-500 rounded-xs`}
      >
        {open ? (
          label
        ) : (
          <LucideMenuSquare className="w-4 h-4 font-bold stroke-3 stroke-violet-500 dark:stroke-amber-200" />
        )}
      </div>

      <section className="flex flex-col gap-2">
        {menu &&
          menu.length > 0 &&
          menu.map((m) => (
            <button
              key={m.id}
              onFocus={(e) => e.target.blur()}
              className={`flex gap-4 items-center cursor-pointer py-2 rounded [transition:all_0.4s_ease] hover:[transition:all_0.4s_ease] 
                ${
                  open
                    ? "hover:pl-2 dark:hover:bg-sky-300/30 hover:bg-purple-300"
                    : "dark:hover:text-cyan-300 hover:text-indigo-600"
                }

                ${
                  pathname === m.link && open
                    ? "dark:bg-sky-600 bg-purple-600 text-white pl-2"
                    : ""
                }
                ${
                  pathname === m.link && !open
                    ? "dark:text-sky-600 text-purple-600"
                    : ""
                }
                `}
              onClick={() => router.replace(m.link as string)}
            >
              <IconTooltip id={m.id} label={m.menuLabel} open={open} />

              {m.menuLabel}
            </button>
          ))}
      </section>
    </section>
  );
};

export default MenuWithLabel;
