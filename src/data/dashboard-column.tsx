import { ColumnDef } from "@tanstack/react-table";
import { ContactData, InvoiceData, TeamData } from "@/types/team-data";

import ColumnLayout from "@/components/dashboard/main/modules/ColumnLayout";

export const team: ColumnDef<TeamData>[] = [
  {
    accessorKey: "id",
    header: ({ column, table }) => (
      <ColumnLayout columnName="ID" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },

  {
    accessorKey: "name",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Name" column={column} table={table} />
    ),
  },

  {
    accessorKey: "age",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Age" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },

  {
    accessorKey: "email",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Email" column={column} table={table} />
    ),
  },

  {
    accessorKey: "phone",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Phone" column={column} table={table} />
    ),
  },

  {
    accessorKey: "access",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Access" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },
];

export const invoices: ColumnDef<InvoiceData>[] = [
  {
    accessorKey: "id",
    header: ({ column, table }) => (
      <ColumnLayout columnName="ID" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },

  {
    accessorKey: "name",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Name" column={column} table={table} />
    ),
  },

  {
    accessorKey: "email",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Email" column={column} table={table} />
    ),
  },

  {
    accessorKey: "phone",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Phone" column={column} table={table} />
    ),
  },

  {
    accessorKey: "cost",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Cost" column={column} table={table} />
    ),
  },

  {
    accessorKey: "date",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Date" column={column} table={table} />
    ),
  },
];

export const contacts: ColumnDef<ContactData>[] = [
  {
    accessorKey: "id",
    header: ({ column, table }) => (
      <ColumnLayout columnName="ID" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },

  {
    accessorKey: "registerID",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Register ID" column={column} table={table} />
    ),
  },

  {
    accessorKey: "name",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Name" column={column} table={table} />
    ),
  },

  {
    accessorKey: "age",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Age" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },

  {
    accessorKey: "email",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Email" column={column} table={table} />
    ),
  },

  {
    accessorKey: "phone",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Phone" column={column} table={table} />
    ),
  },

  {
    accessorKey: "address",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Address" column={column} table={table} />
    ),
  },
  {
    accessorKey: "city",
    header: ({ column, table }) => (
      <ColumnLayout columnName="City" column={column} table={table} />
    ),
  },

  {
    accessorKey: "zipCode",
    header: ({ column, table }) => (
      <ColumnLayout columnName="Zip Code" column={column} table={table} />
    ),
    enableGlobalFilter: false,
  },
];
