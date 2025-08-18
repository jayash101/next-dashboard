"use client";

import Dashboard from "@/components/dashboard/main/Dashboard";

export default function Home() {
  return (
    <section className="flex flex-col gap-4 px-4 pt-8 pl-8">
      <h1 className="text-4xl font-bold uppercase dark:text-sky-400 text-violet-500">
        Dashboard
      </h1>

      <Dashboard />
    </section>
  );
}
