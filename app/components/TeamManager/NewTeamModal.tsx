import React, { FC, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ITeam } from "@/app/GameHandler/Team";
import PlayerSelection from "./PlayerSelection";
import TeamPreview from "./TeamPreview";
import { IPlayer } from "@/app/GameHandler/Player";
import { Button } from "@/components/ui/button";

interface NewTeamModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onTeamCreate: (name: string, color: string, players: IPlayer[]) => void;
}

const NewTeamModal: FC<NewTeamModalProps> = ({
  open,
  setOpen,
  onTeamCreate,
}) => {
  const [selectedPlayers, setSelectedPlayers] = useState<IPlayer[]>([]);
  const [error, setError] = useState<string>("");
  const [name, setName] = React.useState<string>("");
  const [color, setColor] = React.useState<string>("");

  return (
    <Dialog open={open} onOpenChange={setOpen} modal={false}>
      <DialogContent className="min-w-[80%] p-0 gap-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="text-xl font-semibold">
            New Pre-Team
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 p-6 overflow-y-auto">
            <PlayerSelection
              selectedPlayers={selectedPlayers}
              setSelectedPlayers={setSelectedPlayers}
            />
          </div>

          <div className="w-px bg-gray-200" />

          <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
            <TeamPreview
              selectedPlayers={selectedPlayers}
              name={name}
              setName={setName}
              color={color}
              setColor={setColor}
            />
          </div>
        </div>

        <DialogFooter className="px-6 py-4 border-t bg-white">
          <div className="w-full flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {selectedPlayers.length} players selected
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => onTeamCreate(name, color, selectedPlayers)}>Create Team</Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default NewTeamModal;
