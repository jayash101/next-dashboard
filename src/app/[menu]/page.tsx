"use client";

import { useParams } from "next/navigation";
import React from "react";

const MenuPage = () => {
  const { menu } = useParams<{ menu: string }>();
  console.log(menu);
  return (
    <section className="flex flex-col gap-4 px-4 pt-8 pl-8">
      <h1 className="text-4xl font-bold capitalize text-violet-500 dark:text-sky-400">
        {menu}
      </h1>
      <p>Welcome to {menu}</p>
    </section>
  );
};

export default MenuPage;
