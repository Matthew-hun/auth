import { IPlayer } from "@/app/GameHandler/Player";
import { ITeam } from "@/app/GameHandler/Team";
import React, { FC } from "react";
import TeamPreview from "./TeamPreview";

interface TeamsBoxProps {
  teams: Pick<ITeam, "id" | "name" | "color" | "players">[];
}

const TeamsBox: FC<TeamsBoxProps> = ({ teams }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {teams.map((team) => {
        return <TeamPreview name={team.name} color={team.color} selectedPlayers={team.players} />;
      })}
    </div>
  );
};

export default TeamsBox;