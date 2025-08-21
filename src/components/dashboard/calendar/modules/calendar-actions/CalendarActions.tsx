import { CALENDAR_ACTIONS_BUTTON_CONTAINER as buttons } from "@/utils/constant";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";
import ButtonContainer from "./submodules/ButtonContainer";

const CalendarActions = () => {
  return (
    <section className="self-end flex gap-4">
      {buttons &&
        buttons.length > 0 &&
        buttons.map((button) => (
          <ButtonContainer
            key={button.id}
            label={button.label}
            className={
              button.id === "delete_event"
                ? "bg-red-600 dark:bg-red-500 text-white"
                : button.id === "edit_event"
                ? "bg-blue-600 dark:bg-sky-400 text-white"
                : ""
            }
          >
            {button.id === "delete_event" && <Trash2 className="w-4 h-4" />}
            {button.id === "edit_event" && <Edit2 className="w-4 h-4" />}
          </ButtonContainer>
        ))}
    </section>
  );
};

export default CalendarActions;
