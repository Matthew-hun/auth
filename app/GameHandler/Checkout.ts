import { CheckoutType } from "./Settings";

export interface IDart{
    value: number;
    type: CheckoutType;
}

export interface ICheckout{
    score: number;
    first?: IDart;
    second?: IDart;
    third: IDart;
}