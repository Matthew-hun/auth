import { useState, useEffect } from "react";
import { IPlayer } from "../GameHandler/Player";

export default function usePlayers() {
  const [players, setPlayers] = useState<IPlayer[]>([]);

  useEffect(() => {
    const loadPlayers = () => {
      const storedPlayers = localStorage.getItem("players");
      if (storedPlayers) {
        setPlayers(JSON.parse(storedPlayers));
      } else {
        setPlayers([]);
      }
    };

    loadPlayers(); // első betöltés
    window.addEventListener("storage", loadPlayers);

    return () => window.removeEventListener("storage", loadPlayers);
  }, []);

  const AddPlayer = (newPlayerName: string) => {
    if (!newPlayerName) {
      throw new Error("Name cannot be empty!");
    }

    if (players.some((player) => player.name === newPlayerName)) {
      throw new Error("Player with this name already exists!");
    }

    // biztonságos ID generálás
    const newId =
      players.length === 0
        ? 0
        : Math.max(...players.map((p) => p.id ?? -1)) + 1;

    const newPlayer: IPlayer = {
      name: newPlayerName,
      id: newId,
    };

    const newPlayers = [...players, newPlayer];
    setPlayers(newPlayers);
    localStorage.setItem("players", JSON.stringify(newPlayers));
  };

  const RemovePlayer = (playerId: number | null) => {
    if (playerId === null) return;

    const newPlayers = players.filter((player) => player.id !== playerId);
    setPlayers(newPlayers);
    localStorage.setItem("players", JSON.stringify(newPlayers));
  };

  const UpdatePlayer = (playerId: number, updatedPlayer: IPlayer) => {
    const newPlayers = players.map((p) =>
      p.id === playerId ? updatedPlayer : p
    );
    setPlayers(newPlayers);
    localStorage.setItem("players", JSON.stringify(newPlayers));
  };

  return {
    players,
    AddPlayer,
    RemovePlayer,
    UpdatePlayer,
  };
}
