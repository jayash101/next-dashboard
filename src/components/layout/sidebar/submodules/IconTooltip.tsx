import React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  BadgeQuestionMark,
  BarChart,
  Calendar,
  Contact,
  File,
  LineChart,
  Map,
  PieChart,
  User,
  Users,
} from "lucide-react";

const iconTooltipClassName =
  "hover:-rotate-12 [transition:all_0.2s_ease] hover:[transition:all_0.2s_ease]";

const IconTooltip = ({
  id,
  label,
  open,
}: {
  id: string;
  label: string;
  open?: boolean;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {id === "team" ? (
          <Users
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "contact" ? (
          <Contact
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "file" ? (
          <File
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "profile_form" ? (
          <User
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "calendar" ? (
          <Calendar
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "faq" ? (
          <BadgeQuestionMark
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "bar_chart" ? (
          <BarChart
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "pie_chart" ? (
          <PieChart
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "line_chart" ? (
          <LineChart
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : id === "geo_chart" ? (
          <Map
            className={`w-4 h-4
            ${open ? "" : iconTooltipClassName}
            `}
          />
        ) : null}
      </TooltipTrigger>

      <TooltipContent side="left" className={`${open ? "hidden" : "block"}`}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
};

export default IconTooltip;
