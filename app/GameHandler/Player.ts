import { User } from "@prisma/client";
import { ICheckout } from "./Checkout";

export interface IPlayer extends Pick<User, "id" | "name" | "avatar"> {
  preferredCheckout?: ICheckout;
}

export class Player implements IPlayer {
  id: string;
  name: string;
  avatar: string;
  preferredCheckout?: ICheckout;
  constructor(
    id: string,
    name: string,
    avatar: string,
    preferredCheckout?: ICheckout
  ) {
    this.id = id;
    this.name = name;
    this.avatar = avatar;
    if (preferredCheckout) this.preferredCheckout = preferredCheckout;
  }
}
