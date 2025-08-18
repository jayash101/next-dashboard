import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ContactData, InvoiceData, TeamData } from "@/types/team-data";
import { Column, Table } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import React from "react";

const ColumnLayout = ({
  columnName,
  column,
  table,
}: {
  columnName: string;
  column:
    | Column<TeamData, unknown>
    | Column<InvoiceData, unknown>
    | Column<ContactData, unknown>;
  table: Table<TeamData> | Table<InvoiceData> | Table<ContactData>;
}) => {
  return (
    <section className="flex items-center gap-1">
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="data-[state=checked]:bg-white data-[state=checked]:text-purple-600 data-[state=checked]:border-white dark:data-[state=checked]:bg-sky-400 dark:data-[state=checked]:text-white dark:data-[state=checked]:border-sky-400"
      />

      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 text-xs"
      >
        {columnName}

        {column.getIsSorted() === "asc" ? (
          <ArrowUp className="w-3 h-3 ml-2" />
        ) : column.getIsSorted() === "desc" ? (
          <ArrowDown className="w-3 h-3 ml-2" />
        ) : (
          <ArrowUpDown className="w-3 h-3 ml-2" />
        )}
      </Button>
    </section>
  );
};

export default ColumnLayout;
