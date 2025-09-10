"use client";
import { createContext, ReactNode, useContext, useEffect, useReducer } from "react";
import { Game } from "./Game";
import { ITeam } from "./Team";
import { CheckoutType, GameMode, ISettings } from "./Settings";
import { IPlayer } from "./Player";


interface GameContextType {
  game: Game;
  dispatch: React.Dispatch<GameAction>;
}

export enum GameActionType {
  /* SETTINGS */
  SET_SETTINGS,
  SET_TEAMS,
  SET_GAME_MODE,
  SET_CHECKOUT_MODE,
  SET_STARTING_SCORE,
  SET_NUMBER_OF_LEGS,
  SET_STARTING_TEAM_ID,
  SET_RANDOM_STARTING_TEAM,
  SET_TEAM_COLOR,
  /* TEAM MANAGEMENT */
  ADD_TEAM,
  REMOVE_TEAM,
  ADD_PLAYER_TO_TEAM,
  ADD_EMPTY_PLAYER,
  REMOVE_PLAYER_FROM_TEAM,
  UPDATE_PLAYER_IN_TEAM,
  /* GAME MANAGEMENT */
  CREATE_GAME,
  SAVE_GAME,
  LOAD_GAME,
  RESET_FULL,
  /* GAME LOGIC */
  SET_ACTIVE_TEAM,
  SET_ACTIVE_PLAYER_IN_TEAM,
  ADD_SCORE,
  INCREASE_TEAM_INDEX,
  INCREASE_LEG_INDEX,
  REMOVE_SCORE,
}

type GameAction =
  /* SETTINGS */
  | { type: GameActionType.SET_TEAMS; payload: ITeam[] }
  | { type: GameActionType.SET_GAME_MODE; payload: GameMode }
  | { type: GameActionType.SET_CHECKOUT_MODE; payload: CheckoutType }
  | { type: GameActionType.SET_NUMBER_OF_LEGS; payload: number }
  | { type: GameActionType.SET_STARTING_TEAM_ID; payload: number }
  | { type: GameActionType.SET_STARTING_SCORE; payload: number }
  | { type: GameActionType.SET_RANDOM_STARTING_TEAM; payload: boolean }
  | { type: GameActionType.SET_TEAM_COLOR; payload: { teamId: number; color: string }}
  | { type: GameActionType.SET_SETTINGS; payload: ISettings }
  /* TEAM MANAGEMENT */
  | { type: GameActionType.ADD_TEAM }
  | { type: GameActionType.ADD_PLAYER_TO_TEAM; payload: { teamIdx: number; player: IPlayer }}
  | { type: GameActionType.ADD_EMPTY_PLAYER; payload: number }
  | { type: GameActionType.REMOVE_TEAM; payload: number }
  | { type: GameActionType.REMOVE_PLAYER_FROM_TEAM; payload: { teamIdx: number; playerIdx: number } }
  | { type: GameActionType.UPDATE_PLAYER_IN_TEAM; payload: { teamIdx: number; playerIdx: number; newPlayer: IPlayer } }
  /* GAME MANAGEMENT */
  | { type: GameActionType.CREATE_GAME; payload: ISettings }
  | { type: GameActionType.SAVE_GAME }
  | { type: GameActionType.LOAD_GAME }
  | { type: GameActionType.RESET_FULL }
  /* GAME LOGIC */
  | { type: GameActionType.SET_ACTIVE_TEAM; payload: number }
  | { type: GameActionType.SET_ACTIVE_PLAYER_IN_TEAM; payload: { teamIdx: number; playerIdx: number } }
  | { type: GameActionType.ADD_SCORE; payload: { score: number; throws: number; checkoutAttempts: number; teamId: number; player: IPlayer } }
  | { type: GameActionType.INCREASE_TEAM_INDEX }
  | { type: GameActionType.INCREASE_LEG_INDEX }
  | { type: GameActionType.REMOVE_SCORE };

const initialSettings: ISettings = {
    gameMode: GameMode.FirstTo,
    checkoutMode: CheckoutType.Double,
    numberOfLegs: 3,
    startingScore: 501,
    startingTeamId: 0,
    popupScoreDisplay: true,
}

const STORAGE_KEY = 'dart_game_state';

// State betöltése localStorage-ből
const loadGameFromStorage = (): Game => {
  if (typeof window === 'undefined') return new Game(0, initialSettings);
  
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Game objektum újraépítése a mentett adatokból
      const game = new Game(0, parsed.settings);
      return game.LoadFromData(parsed);
    }
  } catch (error) {
    console.warn('Hiba a játék betöltésekor:', error);
  }
  
  return new Game(0, initialSettings);
};

const gameReducer = (state: Game, action: GameAction): Game => {
    let newState: Game;

    try {
        switch (action.type) {
            case GameActionType.CREATE_GAME:
                newState = new Game(0, action.payload);
                localStorage.setItem("game", JSON.stringify(newState));
                return newState;
        
            default:
                return state;
        }
    } catch (error) {
        return state;
    }
}

const GameContext = createContext<GameContextType | null>(null);

export const GameProvider = ({ children }: { children: ReactNode }) => {

  const [game, dispatch] = useReducer(gameReducer, undefined, loadGameFromStorage);

  // Minden state változáskor mentjük a localStorage-be
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("game", JSON.stringify(game));
    }
  }, [game]);

  return (
    <GameContext.Provider value={{ game, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};