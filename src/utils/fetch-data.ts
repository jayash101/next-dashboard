import {
  mockContactData,
  mockInvoiceData,
  mockTeamData,
} from "@/data/mock-team-data";

import { ContactData, InvoiceData, TeamData } from "@/types/team-data";

export const getData: (
  id: "team" | "invoice" | "contact"
) => TeamData[] | InvoiceData[] | ContactData[] | undefined = (id) => {
  // fetch data
  if (id === "team") return mockTeamData;

  if (id === "invoice") return mockInvoiceData;

  if (id === "contact") return mockContactData;
};
