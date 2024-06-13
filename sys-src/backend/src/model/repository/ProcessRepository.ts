// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: ProcessRepository.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {IRepository} from "./IRepository";
import {IProcess} from "../datamodel/IProcess";

/**
 * Holds a list of all processes and provides basic crud functionality
 */
export class ProcessRepository implements IRepository<IProcess>  {

    // singleton
    protected static instance: ProcessRepository;

    private processes: IProcess[];

    public constructor() {
        ProcessRepository.instance = this;

        this.processes = [];
    }

    /**
     * Getter for singleton
     */
    static get Instance(): ProcessRepository {
        return ProcessRepository.instance;
    }

    /**
     * Adds a new {@link IProcess} into the processes list
     * @param process
     */
    create(process: IProcess): void {
        this.processes.push(process);
    }

    /**
     * Deletes an existing process
     * @param process
     */
    delete(process: IProcess): void {
        this.processes.splice(
            this.processes.indexOf(process),1);
    }

    /**
     * Returns a list with all processes
     */
    getAll(): IProcess[] {
        return this.processes;
    }

}