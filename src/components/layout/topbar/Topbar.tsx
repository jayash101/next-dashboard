"use client";

import React, { useState } from "react";

import { useTheme } from "next-themes";

import { Input } from "../../ui/input";

import { Button } from "@/components/ui/button";
import Tab from "./modules/Tab";

import { Moon, Sun } from "lucide-react";
import { Bell, Search, Settings, User } from "lucide-react";

import { TOPBAR_BUTTONS as icons } from "@/utils/constant";

const Topbar = () => {
  const { setTheme } = useTheme();

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const handleClick = (id: string) => {
    if (id === "bell") {
      setIsNotificationOpen(!isNotificationOpen);
      setIsUserOpen(false);
    }

    if (id === "user") {
      setIsUserOpen(!isUserOpen);
      setIsNotificationOpen(false);
    }
  };

  return (
    <section className="flex justify-between p-4">
      {/* SEARCH BAR */}
      <section className="relative focus-within:text-white">
        <Input
          placeholder="Search"
          className="bg-gray-200 border border-purple-700 indent-2 dark:bg-slate-800 dark:border-white rounded-xs focus:bg-purple-800 focus:ring-violet-700! dark:focus:ring-sky-500!"
        />

        <Search className="absolute w-4 h-4 top-1/4 right-4" />
      </section>

      {/* TOPBAR NAVIGATION BUTTONS */}
      <section className="flex gap-2">
        {/* THEME SWITCHER */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() =>
            setTheme((prev) => (prev === "light" ? "dark" : "light"))
          }
          className="cursor-pointer hover:bg-blue-600/30"
        >
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />

          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />

          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* OTHER BUTTONS */}
        {icons &&
          icons.length > 0 &&
          icons.map((icon) => (
            <Button
              variant="ghost"
              key={icon}
              size="icon"
              className={`cursor-pointer relative hover:bg-blue-600/30 
                ${
                  isNotificationOpen && icon === "bell"
                    ? "bg-gray-700/50 hover:bg-blue-700/40"
                    : ""
                }

                ${
                  isUserOpen && icon === "user"
                    ? "bg-gray-700/50 hover:bg-blue-700/40"
                    : ""
                }
                `}
              onClick={() => handleClick(icon)}
            >
              {/* NOTIFICATION BELL ICON */}
              {icon === "bell" && <Bell className="w-4 h-4" />}

              {/* SETTINGS ICON */}
              {icon === "settings" && <Settings className="w-4 h-4" />}

              {/* USER ICON */}
              {icon === "user" && <User className="w-4 h-4" />}
            </Button>
          ))}

        {/* CONTENT FOR NOTIFICATION */}
        <Tab isNotificationOpen={isNotificationOpen} id="notification" />

        {/* CONTENT FOR USER */}
        <Tab isUserOpen={isUserOpen} id="user" />
      </section>
    </section>
  );
};

export default Topbar;
