"use client";

import { DataTable } from "@/components/ui/data-table";
import { invoices } from "@/data/dashboard-column";
import { InvoiceData } from "@/types/team-data";
import { getData } from "@/utils/fetch-data";
import React, { useEffect, useState } from "react";

const InvoicesBalances = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData[]>([]);

  useEffect(() => {
    const data = getData("invoice") as InvoiceData[];

    setInvoiceData(data);
  }, []);

  return (
    <section className="container mx-auto py-10">
      <DataTable columns={invoices} data={invoiceData} />
    </section>
  );
};

export default InvoicesBalances;
