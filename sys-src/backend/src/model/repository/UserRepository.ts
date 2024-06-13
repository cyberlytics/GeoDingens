// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: UserRepository.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {IRepository} from "./IRepository";
import {User} from "../datamodel/User";

/**
 * Holds a list of all users
 */
export class UserRepository implements IRepository<User> {

    // singleton
    protected static instance: UserRepository;

    private users: User[];

    public constructor() {
        UserRepository.instance = this;

        this.users = [];
    }

    /**
     * Getter for singleton
     */
    static get Instance(): UserRepository {
        return UserRepository.instance;
    }

    /**
     * Adds a new {@link User} into the users list
     * @param user
     * @requires    user != undefined &&
     *              !GetAll().contains(user)
     */
    create(user: User): void {
        this.users.push(user);
    }

    /**
     * Deletes an existing user
     * @param user
     * @requires getAll().contains(user)
     */
    delete(user: User): void {
        this.users.splice(
            this.users.indexOf(user), 1)
    }

    /**
     * Returns a list with all users
     */
    getAll(): User[] {
        return this.users;
    }

    getUserbyToken(token : string) : User {
        for (let element of this.users) {
            if (element.Token == token) {
                return element
            }

        }
        return new User();
    }


}