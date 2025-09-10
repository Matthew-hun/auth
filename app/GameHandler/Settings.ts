export enum GameMode {
  FirstTo = "First To",
  BestOf = "Best Of",
}
export enum CheckoutType {
  Simple = "Simple",
  Double = "Double",
  Triple = "Triple",
}
export interface ISettings {
  gameMode: GameMode;
  checkoutMode: CheckoutType;
  startingScore: number;
  startingTeamId: number;
  numberOfLegs: number;
  popupScoreDisplay: boolean;
}

export class Settings implements ISettings {
  gameMode: GameMode;
  checkoutMode: CheckoutType;
  startingScore: number;
  startingTeamId: number;
  numberOfLegs: number;
  popupScoreDisplay: boolean;
  constructor(
    gameMode: GameMode,
    checkoutMode: CheckoutType,
    startingScore: number,
    startingTeamId: number,
    numberOfLegs: number
  ) {
    this.gameMode = gameMode;
    this.checkoutMode = checkoutMode;
    this.startingScore = startingScore;
    this.startingTeamId = startingTeamId;
    this.numberOfLegs = numberOfLegs;
    this.popupScoreDisplay = true;
  }
}
