"use client";
import React, { FC, useState } from "react";
import AppSidebar from "../components/menu/Sidebar";
import { useSidebar } from "../hooks/useSidebar";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { ITeam } from "../GameHandler/Team";
import NewTeamModal from "../components/TeamManager/NewTeamModal";
import { IPlayer } from "../GameHandler/Player";
import TeamsBox from "../components/TeamManager/TeamsBox";

const page = () => {
  const { isOpen, setIsOpen } = useSidebar();

  const { data: session, status } = useSession();

  const [teams, setTeams] = useState<Pick<ITeam, "id" | "name" | "color" | "players">[]>([]);
  const [newTeamModalOpen, setNewTeamModalOpen] = useState<boolean>(false);

  const AddTeam = () => {
    setNewTeamModalOpen(true);
  };

  if (!session) {
    return <div>Login</div>;
  }

  const handleTeamsChange = (
    name: string,
    color: string,
    players: IPlayer[]
  ) => {
    const newTeam: Pick<ITeam, "id" | "name" | "color" | "players"> = {
      id: (teams.length + 1).toString(),
      name: name,
      color: color,
      players: players,
    };
    setTeams([...teams, newTeam]);
  };

  return (
    <div className="w-screen h-screen flex">
      <AppSidebar open={isOpen} setOpen={setIsOpen} />
      <div className="flex flex-col flex-1 p-8 overflow-x-hidden">
        <Button onClick={AddTeam} className="flex w-fit">
          New Team
        </Button>
        <NewTeamModal
          open={newTeamModalOpen}
          setOpen={setNewTeamModalOpen}
          onTeamCreate={handleTeamsChange}
        />
        <div className="mt-4 w-full h-full">
          <TeamsBox teams={teams} />
        </div>
      </div>
    </div>
  );
};

export default page;
