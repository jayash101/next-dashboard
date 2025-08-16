"use client";

import { LogOut, User2 } from "lucide-react";
import React from "react";

const Tab = ({
  isNotificationOpen,
  isUserOpen,
  id,
}: {
  isNotificationOpen?: boolean;
  isUserOpen?: boolean;
  id: "notification" | "user";
}) => {
  return id === "notification" ? (
    <section
      className={`
        ${
          !isNotificationOpen
            ? "hidden"
            : "absolute right-4 mt-10 dark:bg-sky-300/30 bg-blue-500/50 dark:text-white text-blue-500 p-4 w-80 rounded flex flex-col gap-2"
        }
          `}
    >
      <span className="flex justify-between w-full p-1 px-3 bg-white rounded dark:bg-blue-500/50">
        <span className="content-center max-w-2xl pr-2 overflow-hidden text-xs whitespace-nowrap text-ellipsis">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illo dicta
          necessitatibus similique odio ipsa vel eaque! Culpa porro nulla
          architecto pariatur consectetur provident necessitatibus praesentium
          minima. Rem ipsam sequi rerum.
        </span>
        <button>x</button>
      </span>

      <span className="flex justify-between w-full p-1 px-3 bg-white rounded dark:bg-blue-500/50">
        <span className="content-center max-w-2xl pr-2 overflow-hidden text-xs whitespace-nowrap text-ellipsis">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut minima
          enim corporis ipsam, nam voluptatum aperiam, quae natus magnam nulla
          veritatis quaerat optio, molestias ullam et quo voluptas voluptates
          perspiciatis.
        </span>
        <button>x</button>
      </span>

      <span className="flex justify-between w-full p-1 px-3 bg-white rounded dark:bg-blue-500/50">
        <span className="content-center max-w-2xl pr-2 overflow-hidden text-xs whitespace-nowrap text-ellipsis">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. At voluptate
          accusantium aliquam fugit assumenda ad dignissimos quos magni?
          Reiciendis quo mollitia perferendis est, deleniti eaque deserunt
          cupiditate ipsa delectus ducimus!
        </span>
        <button>x</button>
      </span>

      <span className="flex justify-between w-full p-1 px-3 bg-white rounded dark:bg-blue-500/50">
        <span className="content-center max-w-2xl pr-2 overflow-hidden text-xs whitespace-nowrap text-ellipsis">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem ea
          distinctio, modi nesciunt quae velit incidunt eos fugit magnam,
          voluptas rerum voluptatum quasi vero, mollitia enim eaque inventore
          nulla vitae.
        </span>
        <button>x</button>
      </span>

      <a
        href="#"
        className="mt-2 text-sm font-medium text-center text-blue-600 dark:text-blue-500 hover:underline"
      >
        See All
      </a>
    </section>
  ) : id === "user" ? (
    <section
      className={`${
        !isUserOpen
          ? "hidden"
          : "absolute right-4 mt-10 dark:bg-blue-500/30 bg-gray-300 dark:shadow-none shadow shadow-gray-400 dark:text-white text-blue-500 p-4 w-60 rounded flex flex-col gap-2"
      }`}
    >
      <ul className="flex flex-col gap-4 px-2">
        <span className="text-blue-600 dark:text-white">Logged in as</span>

        <button className="py-1 text-sm rounded dark:text-white text-black flex gap-2 items-center [transition:all_ease_0.4s] hover:[transition:all_ease_0.4s] hover:bg-green-500/50 hover:text-white hover:px-3 cursor-pointer">
          Account
          <User2 className="w-4 h-4" />
        </button>

        <button className="py-1 text-sm rounded dark:text-white text-black flex gap-2 items-center [transition:all_ease_0.4s] hover:[transition:all_ease_0.4s] hover:bg-red-500/80 hover:text-white hover:px-3 cursor-pointer">
          Logout
          <LogOut className="w-4 h-4" />
        </button>
      </ul>
    </section>
  ) : null;
};

export default Tab;
