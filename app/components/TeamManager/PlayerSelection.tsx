import { IPlayer } from "@/app/GameHandler/Player";
import React, { FC, ReactNode, useState } from "react";
import { Listbox, ListboxItem } from "@heroui/listbox";
import { useSession } from "next-auth/react";
import { ColorPicker, ConfigProvider, Input } from "antd";
import PlayerAvatar from "../Shared/Aavatar";
import {
  Search,
  Users,
  Check,
  Plus,
  UserCheck,
  Crown,
  Shield,
} from "lucide-react";

interface PlayerSelectionProps {
  selectedPlayers: IPlayer[];
  setSelectedPlayers: (players: IPlayer[]) => void;
}

const PlayerSelection: FC<PlayerSelectionProps> = ({
  selectedPlayers,
  setSelectedPlayers,
}) => {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const selectedKeys = new Set(selectedPlayers.map((p) => p.id));

  const playersMock: IPlayer[] = [
    {
      id: session?.user?.id as string,
      name: session?.user?.name as string,
      avatar: session?.user?.image as string,
    },
    { id: "a", name: "Player 2", avatar: "" },
    { id: "b", name: "Player 3", avatar: "" },
    { id: "c", name: "Player 4", avatar: "" },
  ];

  // Filter players based on search term
  const filteredPlayers = playersMock.filter((player) =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlayerToggle = (playerId: string) => {
    const player = playersMock.find((p) => p.id === playerId);
    if (!player) return;

    if (selectedKeys.has(playerId)) {
      // Remove player
      setSelectedPlayers(selectedPlayers.filter((p) => p.id !== playerId));
    } else {
      // Add player
      setSelectedPlayers([...selectedPlayers, player]);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Select Players
          </h3>
        </div>
        <p className="text-sm text-gray-500">Choose players for your team</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search players..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:border-gray-300 focus:outline-none transition-all duration-200 text-sm"
        />
      </div>

      {/* Selection Stats */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <UserCheck className="w-4 h-4" />
          <span>{selectedPlayers.length} selected</span>
        </div>
        <div className="text-xs text-gray-400">
          {filteredPlayers.length} available
        </div>
      </div>

      {/* Player List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredPlayers.length > 0 ? (
          filteredPlayers.map((player, index) => {
            const isSelected = selectedKeys.has(player.id);
            const isCurrentUser = player.id === session?.user?.id;

            return (
              <div
                key={player.id}
                onClick={() => handlePlayerToggle(player.id)}
                className={`group relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "border-gray-300 bg-gray-50 shadow-sm"
                    : "border-gray-100 hover:border-gray-200 hover:bg-gray-25"
                }`}
              >
                {/* Selection Checkbox */}
                <div
                  className={`flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all duration-200 ${
                    isSelected
                      ? "bg-gray-800 border-gray-800"
                      : "border-gray-300 group-hover:border-gray-400"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>

                {/* Player Avatar */}
                <div className="relative">
                  <PlayerAvatar player={player} />
                  {isCurrentUser && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 border-2 border-white rounded-full flex items-center justify-center">
                      <Crown className="w-2 h-2 text-yellow-800" />
                    </div>
                  )}
                  {isSelected && !isCurrentUser && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full flex items-center justify-center">
                      <Check className="w-2 h-2 text-white" />
                    </div>
                  )}
                </div>

                {/* Player Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 truncate">
                      {player.name}
                    </span>
                    {isCurrentUser && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full font-medium">
                        You
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    {isSelected ? "Selected" : "Available"}
                  </div>
                </div>

                {/* Selection Indicator */}
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    isSelected
                      ? "bg-gray-400"
                      : "bg-gray-200 group-hover:bg-gray-300"
                  }`}
                />

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="font-medium text-gray-900 mb-1">No players found</p>
            <p className="text-sm text-gray-500">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </div>

      {/* Footer Summary */}
      {selectedPlayers.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">
                Team Ready
              </span>
            </div>
            <div className="flex -space-x-2">
              {selectedPlayers.slice(0, 3).map((player, index) => (
                <div key={player.id} className="relative">
                  <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2">
                    <PlayerAvatar player={player} />
                  </div>
                </div>
              ))}
              {selectedPlayers.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                  <Plus className="w-3 h-3 text-gray-600" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ListboxWrapper = ({ children }: { children: ReactNode }) => (
  <div className="w-full border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden">
    {children}
  </div>
);

export default PlayerSelection;
