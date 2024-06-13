// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: SortProcess.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {Process} from "./Process";
import {Order} from "../enums/Order";
import {Analyse} from "./Analyse";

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
}