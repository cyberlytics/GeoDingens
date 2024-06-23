// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: Process.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {Analyse} from "./Analyse";
import {IProcess} from "./IProcess";

/**
 * A process is a single unit of work, that will be applied to the data source appended to
 * an {@link Analysis}. A process is exclusively assigned to an {@link Analysis}.
 */
export abstract class Process  implements IProcess{

    private id: string;
    private analysis: Analyse;

    public constructor(analysis: Analyse) {

        this.id = crypto.randomUUID();
        this.analysis = analysis;
    }

    get Id(): string {
        return this.id;
    }

    get Analysis(): Analyse {
        return this.analysis;
    }

    public async applyToData(data: JSON): Promise<JSON> {
        return new Promise<JSON>((resolve, reject) => {
            resolve(data);
        });
    }
}