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
import { ISettings } from "@/app/GameHandler/Settings";
import { useGame } from "@/app/GameHandler/GameProvider";
import GameSettings from "./GameSettings";
import MainTeamSettings from "./TeamSettings/MainTeamSettings";

interface SettingsProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const Settings: FC<SettingsProps> = ({ open, setOpen }) => {
  const { game } = useGame();
  const [settings, setSettings] = useState<ISettings>(game.settings);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="min-w-[80%]">
        <DialogHeader>
          <DialogTitle>Game Setup</DialogTitle>
          <GameSettings settings={settings} setSettings={setSettings} />
         <MainTeamSettings />
        </DialogHeader>
        <DialogFooter>
            <div className="text-black">Itt lesz egy button</div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default Settings;
