import {Analyse} from "./Analyse";

export interface IProcess {
    Id: string;
    Analysis: Analyse;

    applyToData(data: JSON): Promise<JSON>;
}