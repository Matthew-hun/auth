import { IPlayer } from "./Player";

export interface ITeam {
  id: string;
  name: string;
  wins: number;
  players: IPlayer[];
  color: string;
  currPlayerIdx: number;
}

export class Team implements ITeam {
  id: string;
  name: string;
  wins: number;
  players: IPlayer[];
  color: string;
  currPlayerIdx: number;
  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.wins = 0;
    this.players = [];
    this.color = "#ffffff";
    this.currPlayerIdx = 0;
  }

  AddPlayer(player: IPlayer) {
    this.players.push(player);
  }

  RemovePlayer(playerId: string) {
    this.players = this.players.filter((p) => p.id !== playerId);
  }
}
