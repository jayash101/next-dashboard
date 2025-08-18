import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { SidebarHeader, SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";

const SideHeader = ({ open }: { open: boolean }) => {
  return (
    <SidebarHeader className={`flex flex-col gap-2 dark:bg-slate-800`}>
      <section className="flex items-center justify-center gap-2 py-2">
        <h1
          className={`text-lg text-center uppercase font-bold tracking-wide p-4
            ${open ? "block" : "hidden"}
            `}
        >
          Admin Central
        </h1>

        <SidebarTrigger className="w-6 h-6 text-purple-600 scale-125 cursor-pointer dark:text-sky-500" />
      </section>

      <Separator
        className={`dark:bg-gray-300 bg-black -mt-1 dark:visible invisible`}
      />

      <section className="flex flex-col items-center gap-4 py-4">
        <Avatar className={`${open ? "w-20 h-20" : "w-8 h-8"} overflow-hidden`}>
          <AvatarImage
            src={"https://github.com/shadcn.png"}
            className="object-cover w-full h-full"
          />
          <AvatarFallback>Profile Image</AvatarFallback>
        </Avatar>

        <section
          className={`flex flex-col gap-1 items-center
            ${open ? "flex" : "hidden"}
            `}
        >
          <span className="text-2xl font-medium tracking-wide text-purple-600 dark:text-blue-300">
            Name
          </span>

          <span className="text-sm uppercase text-violet-600/80 dark:text-cyan-300">
            Role
          </span>
        </section>
      </section>
    </SidebarHeader>
  );
};

export default SideHeader;
