"use client";

import React from "react";

import { useParams } from "next/navigation";
import ManageTeam from "@/components/dashboard/manage-team/ManageTeam";
import ContactsInformation from "@/components/dashboard/contact-information/ContactsInformation";
import InvoicesBalances from "@/components/dashboard/invoices-balances/InvoicesBalances";
import ProfileForm from "@/components/dashboard/profile-form/ProfileForm";
import Calendar from "@/components/dashboard/calendar/Calendar";
import FaqPage from "@/components/dashboard/faq-page/FaqPage";
import BarChart from "@/components/dashboard/charts/bar/BarChart";
import PieChart from "@/components/dashboard/charts/pie/PieChart";
import LineChart from "@/components/dashboard/charts/LineChart";
import GeoChart from "@/components/dashboard/charts/GeoChart";

const MenuPage = () => {
  const { menu } = useParams<{ menu: string }>();
  console.log(menu);

  return (
    <section className="flex flex-col gap-4 px-6 pt-8 pl-6 max-w-5xl min-w-full">
      <h1 className="text-4xl font-bold uppercase text-violet-500 dark:text-sky-400">
        {menu === "profile-form" ? "Create User" : menu.split("-").join(" ")}
      </h1>

      {menu === "manage-team" && <ManageTeam />}
      {menu === "contacts-information" && <ContactsInformation />}
      {menu === "invoices-balances" && <InvoicesBalances />}
      {menu === "profile-form" && <ProfileForm />}
      {menu === "calendar" && <Calendar />}
      {menu === "faq-page" && <FaqPage />}
      {menu === "bar-chart" && <BarChart />}
      {menu === "pie-chart" && <PieChart />}
      {menu === "line-chart" && <LineChart />}
      {menu === "geo-chart" && <GeoChart />}
    </section>
  );
};

export default MenuPage;
