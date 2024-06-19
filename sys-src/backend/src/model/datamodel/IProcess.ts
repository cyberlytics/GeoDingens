import {Analyse} from "./Analyse";

export interface IProcess {
    Analysis: Analyse;

    applyToData(data: JSON): Promise<JSON>;
}