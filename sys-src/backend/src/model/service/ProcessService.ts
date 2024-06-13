import * as Process from "node:process";
import {IProcess} from "../datamodel/IProcess";
import {ProcessRepository} from "../repository/ProcessRepository";


export class ProcessService {

    public constructor() {}

    /**
     * Adds a new process into the repository
     * @requires    process !== undefined &&
     *              !ProcessRepository.Instance.Includes(process)
     * @param process
     */
    public async addProcess(process: IProcess): Promise<void> {

        // check, if repositories have been initialized
        if (ProcessRepository.Instance === undefined) {
            new ProcessRepository();
        }

        ProcessRepository.Instance.create(process);
    }

    /**
     * Finds all processes, that belong to a given {@link Analyse}
     * @param analysisId
     * @returns An array with all processes belongig to analysis with given analysisId
     */
    public async getProcessesForAnalysis(analysisId: string): Promise<IProcess[]> {
        return new Promise((resolve, reject) => {

            // check, if repositories have been initialized
            if (ProcessRepository.Instance === undefined) {
                new ProcessRepository();
            }

            resolve(ProcessRepository.Instance.getAll().filter(process => process.Analysis.Id === analysisId));
        });
    }
}