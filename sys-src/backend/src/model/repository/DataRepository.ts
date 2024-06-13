// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: UserRepository.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {IRepository} from "./IRepository";
import {Data} from "../datamodel/Data";
import {User} from "../datamodel/User";
import {Analyse} from "../datamodel/Analyse";

/**
 * Holds a list of all users
 */
export class DataRepository implements IRepository<Data> {

    // singleton
    protected static instance: DataRepository;

    private datalist: Data[];

    public constructor() {
        DataRepository.instance = this;

        this.datalist = [];
    }

    /**
     * Getter for singleton
     */
    static get Instance(): DataRepository {
        return DataRepository.instance;
    }

    /**
     * Adds a new {@link Data} into the data list
     * @param data
     * @requires    data != undefined &&
     *              !GetAll().contains(user)
     */
    create(data: Data): void {
        this.datalist.push(data);
    }

    /**
     * Deletes an existing data-object
     * @param user
     * @requires getAll().contains(user)
     */
    delete(user: Data): void {
        this.datalist.splice(
            this.datalist.indexOf(user), 1)
    }

    /**
     * Returns a list with all data
     */
    getAll(): Data[] {
        return this.datalist;
    }

    getDatabyId(id : string) : Data {
        for (let element of this.datalist) {
            if (element.Id == id) {
                return element
            }
        }
        return new Data( JSON, new Analyse("",new User()), new User());
    }


}