import { IScore } from "./Score";
import { ISettings } from "./Settings";
import { ITeam } from "./Team";

export enum GameState {Initialized, Running, Paused, Finished}

export interface IGame {
    id: number;
    teams: ITeam[];
    scores: IScore[];
    currentTeamIdx: number;
    currentLeg: number;
    settings: ISettings;
    gameState: GameState;
}

export class Game implements IGame {
    id: number;
    teams: ITeam[];
    scores: IScore[];
    currentTeamIdx: number
    currentLeg: number
    settings: ISettings;
    gameState: GameState;
    constructor(id: number, settings: ISettings) {
        this.id = id;
        this.teams = [];
        this.scores = [];
        this.currentTeamIdx = settings.startingTeamId;
        this.currentLeg = 1;
        this.settings = settings;
        this.gameState = GameState.Initialized;
    }

    AddTeam = (team: ITeam) => {
        this.teams.push(team);
    }

    RemoveTeam = (teamId: number) => {
        this.teams = this.teams.filter(team => team.id !== teamId);
    }
}