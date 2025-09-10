import { Button } from "@/components/ui/button";
import { button } from "@heroui/theme";
import React from "react";

interface TeamButtonsProps {
  title: string;
  onClick: () => void;
}

const buttons: TeamButtonsProps[] = [
  { title: "Create Team", onClick: () => console.log("Add Team clicked") },
  {
    title: "Randomize Teams",
    onClick: () => console.log("Remove Team clicked"),
  },
  {
    title: "Load Teams",
    onClick: () => console.log("Randomize Teams clicked"),
  },
];

const TeamButtons = () => {
  return <div className="flex gap-2">{
    buttons.map((btn) => (
      <Button key={btn.title} variant="default" onClick={btn.onClick}>
        {btn.title}
      </Button>
    ))
  }</div>;
};

export default TeamButtons;
