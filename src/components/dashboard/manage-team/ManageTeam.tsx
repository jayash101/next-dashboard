"use client";

import { DataTable } from "@/components/ui/data-table";
import { TeamData } from "@/types/team-data";
import React, { useEffect, useState } from "react";
import { team } from "../../../data/dashboard-column";
import { getData } from "@/utils/fetch-data";

const ManageTeam = () => {
  const [teamData, setTeamData] = useState<TeamData[]>([]);

  useEffect(() => {
    const data = getData("team") as TeamData[];
    setTeamData(data);
  }, []);

  console.log(teamData);

  return (
    <section className="container mx-auto py-10">
      <DataTable columns={team} data={teamData} />
    </section>
  );
};

export default ManageTeam;
