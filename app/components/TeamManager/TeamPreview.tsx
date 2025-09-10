import { IPlayer } from "@/app/GameHandler/Player";
import React, { FC, ReactNode } from "react";
import { Listbox, ListboxItem } from "@heroui/listbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSession } from "next-auth/react";
import { ColorPicker, ConfigProvider, Input } from "antd";
import PlayerAvatar from "../Shared/Aavatar";
import { Users, Trophy, Star, ChevronRight } from "lucide-react";

interface TeamPreviewProps {
  selectedPlayers: IPlayer[];
  name: string;
  setName?: (name: string) => void;
  color: string;
  setColor?: (color: string) => void;
}

const TeamPreview: FC<TeamPreviewProps> = ({ selectedPlayers, name, setName, color, setColor }) => {

  return (
    <ConfigProvider
      theme={{
        components: {
          Input: {
            activeBg: "transparent",
            activeBorderColor: "transparent", 
            hoverBg: "transparent",
            hoverBorderColor: "transparent",
            colorBorder: "transparent",
            colorBgContainer: "transparent",
          },
          Button: {
            defaultBg: "var(--color-background-light)",
            defaultHoverBg: "var(--color-background)",
            defaultActiveBg: "var(--color-background)",
            defaultBorderColor: "var(--color-primary)",
            defaultHoverBorderColor: "var(--color-primary-hover)",
            defaultActiveBorderColor: "var(--color-primary-active)",
            defaultColor: "var(--color-primary)",
            defaultHoverColor: "var(--color-primary-hover)",
            defaultActiveColor: "var(--color-primary-active)",
            borderRadius: 12,
          },
        },
        token: {
          colorTextPlaceholder: "rgb(156, 163, 175)",
          fontSize: 16,
          fontFamily: "inherit",
        },
      }}
    >
      <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 hover:border-gray-300 transition-all duration-300 bg-gradient-to-br from-gray-50/50 to-white/50 backdrop-blur-sm">
        {/* Header Section */}
        <div className="p-6 pb-4">
          <div className="flex items-start gap-4">
            {/* Team Color/Icon */}
            <div className="relative">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg relative cursor-pointer border-4 border-white group-hover:scale-105 transition-transform duration-200"
                style={{ backgroundColor: color || "#6366f1" }}
              >
                {name ? name.charAt(0).toUpperCase() : <Users className="w-6 h-6 text-white" />}
                <ColorPicker
                  value={color}
                  onChange={setColor ? (color) => setColor(color.toHexString()) : () => {}}
                  trigger="click"
                  showText={false}
                  size="small"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              </div>
            </div>

            {/* Team Info */}
            <div className="flex-1 min-w-0">
              <div className="mb-2">
                <Input
                  variant="borderless"
                  placeholder="Enter team name..."
                  value={name}
                  onChange={setName ? (e) => setName(e.target.value) : () => {}}
                  disabled={!setName}
                  className="text-xl font-semibold p-0 h-auto"
                  style={{ 
                    backgroundColor: "transparent", 
                    padding: 0,
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                />
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Trophy className="w-4 h-4" />
                  <span>Team #{String(1).padStart(3, "0")}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{selectedPlayers.length} players</span>
                </div>
              </div>
            </div>

            {/* Status Indicator */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                Draft Mode
              </div>
            </div>
          </div>
        </div>

        {/* Players Section */}
        <div className="px-6 pb-6">
          <div className="mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
              Selected Players
            </span>
          </div>
          
          {selectedPlayers.length > 0 ? (
            <div className="space-y-3">
              {selectedPlayers.map((player, playerIndex) => (
                <PlayerPreview key={playerIndex} player={player} index={playerIndex} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">No players selected</p>
              <p className="text-sm text-gray-400 mt-1">Add players to build your team</p>
            </div>
          )}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-100/20 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-gray-100/10 to-transparent rounded-full transform -translate-x-12 translate-y-12 group-hover:scale-110 transition-transform duration-500"></div>
      </div>
    </ConfigProvider>
  );
};

export default TeamPreview;

const PlayerPreview: FC<{ player: IPlayer; index: number }> = ({ player, index }) => {
  return (
    <div className="group flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-white/80 hover:bg-white hover:border-gray-300 hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Player Number */}
        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600 group-hover:bg-gray-200 transition-colors">
          #{index + 1}
        </div>
        
        {/* Avatar */}
        <div className="relative">
          <PlayerAvatar player={player} />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
        </div>
        
        {/* Player Info */}
        <div className="flex-1 min-w-0">
          <div className="font-medium text-gray-900 truncate">{player.name}</div>
          <div className="text-sm text-gray-500">Ready to play</div>
        </div>
      </div>

      {/* Action Indicator */}
      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-200" />
    </div>
  );
};