"use client";

import { DataTable } from "@/components/ui/data-table";
import { contacts } from "@/data/dashboard-column";
import { ContactData } from "@/types/team-data";
import { getData } from "@/utils/fetch-data";
import React, { useEffect, useState } from "react";

const ContactsInformation = () => {
  const [contactData, setContactData] = useState<ContactData[]>([]);

  useEffect(() => {
    const data = getData("contact") as ContactData[];

    setContactData(data);
  }, []);

  return (
    <section className="mx-auto py-10">
      <DataTable columns={contacts} data={contactData} />
    </section>
  );
};

export default ContactsInformation;
