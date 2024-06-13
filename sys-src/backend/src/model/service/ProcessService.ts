import * as Process from "node:process";
import {IProcess} from "../datamodel/IProcess";
import {ProcessRepository} from "../repository/ProcessRepository";


export class ProcessService {

    public constructor() {}

    /**
     * Adds a new process into the repository
     * @requires    process !== undefined &&
 *                  !ProcessRepository.Instance.Includes(process)
     * @param process
     */
    public async addProcess(process: IProcess): Promise<void> {

        // check, if repositories have been initialized
        if (ProcessRepository.Instance === undefined) {
            new ProcessRepository();
        }

        ProcessRepository.Instance.create(process);
    }
}