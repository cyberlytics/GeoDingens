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
     * @returns An array with all processes belonging to analysis with given analysisId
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

    /**
     * Searches all existing processes for given id and returns whether one is found or not
     * @param processId
     * @returns If a process with given id exists or not
     */
    public async checkProcessExists (processId: string): Promise<boolean> {
        return new Promise((resolve, reject): void => {

            // check, if repository has been initialized
            if (ProcessRepository.Instance === undefined) {
                new ProcessRepository();
            }

            resolve(ProcessRepository.Instance.getAll().find(process => process.Id === processId) !== undefined);
        });
    }

    /**
     * Searches all processes and returns the one with matching id
     * @requires checkProcessExists(processId)
     * @param processId
     * @returns The process of interest
     */
    public async getProcessById(processId: string): Promise<IProcess> {
        return new Promise((resolve, reject): void => {

            // check, if repository has been initialized
            if (ProcessRepository.Instance === undefined) {
                new ProcessRepository();
            }

            let process: IProcess | undefined = ProcessRepository.Instance.getAll().find(process => process.Id === processId)
            if (process !== undefined) {
                resolve(process);
            }
            reject();
        });
    }

    /**
     * Deletes a given process from the repository
     * @requires process !== undefined
     * @ensures checkProcessExists(process.Id) === false
     * @param process
     */
    public async deleteProcess(process: IProcess): Promise<void> {
        return new Promise((resolve, reject): void => {

            // check, if repository has been initialized
            if (ProcessRepository.Instance === undefined) {
                new ProcessRepository();
            }

            ProcessRepository.Instance.delete(process);
            resolve();
        });
    }
}