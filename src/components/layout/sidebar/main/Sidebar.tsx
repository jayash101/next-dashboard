"use client";

import React from "react";

import MenuWithLabel from "../submodules/MenuWithLabel";

import {
  MENU_LABELS as menuLabels,
  MENU_DATA as data,
  MENU_PAGES as pages,
  MENU_CHARTS as charts,
} from "@/utils/constant";

import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Home } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import SideHeader from "../modules/SidebarHeader";

const AppSidebar = () => {
  const { open } = useSidebar();

  const pathname = usePathname();
  const router = useRouter();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SideHeader open={open} />

      <SidebarContent
        className={"border-white dark:bg-slate-800 border-y-2 mb-4"}
      >
        <ScrollArea className={`h-full py-2 ${open ? "px-4" : "px-2"}`}>
          <ul className="flex flex-col gap-6 py-4 mr-4 text-sm">
            <Tooltip>
              <button
                onFocus={(e) => e.target.blur()}
                className={`flex gap-4 items-center cursor-pointer py-2 rounded [transition:all_0.4s_ease] hover:[transition:all_0.4s_ease]
                    ${
                      open
                        ? "dark:hover:bg-sky-300/30 hover:bg-purple-300 hover:pl-2"
                        : "dark:hover:text-sky-300"
                    }

                    ${
                      pathname === "/" && open
                        ? "dark:bg-sky-600 bg-purple-600 text-white pl-2"
                        : ""
                    }
                    `}
                onClick={() => router.push("/")}
              >
                <TooltipTrigger asChild>
                  <Home
                    className={`w-4 h-4
            ${
              open
                ? ""
                : "hover:-rotate-12 [transition:all_0.2s_ease] hover:[transition:all_0.2s_ease]"
            }
                ${
                  pathname === "/" && !open
                    ? "dark:fill-sky-600 fill-purple-600 text-purple-600 dark:text-sky-600"
                    : ""
                }
            `}
                  />
                </TooltipTrigger>
                Dashboard
              </button>

              <TooltipContent
                side="left"
                align="center"
                className={`${open ? "hidden" : "block"}`}
              >
                <span>Dashboard</span>
              </TooltipContent>
            </Tooltip>

            {menuLabels &&
              menuLabels.length > 0 &&
              menuLabels.map((menu) => (
                <MenuWithLabel
                  key={menu.id}
                  label={menu.text}
                  open={open}
                  menu={
                    menu.id === "data"
                      ? data
                      : menu.id === "pages"
                      ? pages
                      : menu.id === "charts"
                      ? charts
                      : []
                  }
                />
              ))}
          </ul>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="text-xs font-semibold text-center text-white bg-purple-600 dark:mt-0 dark:bg-slate-700">
        {open ? "Made by Jayash" : "JB"}
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
