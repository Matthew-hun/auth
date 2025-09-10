import { IPlayer } from "@/app/GameHandler/Player";
import React, { FC } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { de } from "zod/v4/locales";

interface AvatarProps {
  player: IPlayer;
}

const PlayerAvatar: FC<AvatarProps> = ({ player }) => {
  return (
    <Avatar>
      <AvatarImage src={player.avatar} />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
};

export default PlayerAvatar;
