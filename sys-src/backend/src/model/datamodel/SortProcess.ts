// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: SortProcess.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {Process} from "./Process";
import {Order} from "../enums/Order";
import {Analyse} from "./Analyse";
import {Data} from "./Data";
import {spawn} from "child_process";
import {pythonCommand} from "../../index";
import {geoJsonExample01} from "../../test/csv_test_files/GeoJSONExamples";

/**
 * A SortProcess changes the order in which the data is presented sorted by a given column. This works for
 * alphanumeric as well as numeric columns.
 */
export class SortProcess extends Process{

    private type: string = "sort"   // needed for frontend code to recognize type of process
    private column: string;
    private order: Order;

    /**
     * @requires analysis.data.Columns.includes(column)
     * @param analysis
     * @param column
     * @param order
     */
    public constructor(analysis: Analyse, column: string, order: Order) {
        super(analysis);

        this.column = column;
        this.order = order;
    }

    /**
     * Applies this sort process to some data
     * @param data          The data, that shall be processed. Needs to be in GeoJSON format
     * @returns A GeoJSON with this process applied
     */
    public async applyToData(data: JSON): Promise<JSON> {
        return new Promise<JSON>((resolve, reject) => {
            const { spawn } = require("child_process")
            const pythonProcess = spawn(pythonCommand, [
                './src/python/ApplySortProcess.py',
                JSON.stringify(data),
                this.column,
                this.order === Order.Ascending ? "ascending" : "descending",
            ]);

            pythonProcess.on('error', (error: Error) => {
                reject(error.toString());
            });
            pythonProcess.stdout.on('data', (data: Buffer) => {
                resolve(JSON.parse(data.toString()));
            });
            pythonProcess.stderr.on('data', (data: Buffer) => {
                reject(data.toString());
            });
        });
    }
}