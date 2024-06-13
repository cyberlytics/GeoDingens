// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: UserService.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

import {UserRepository} from "../repository/UserRepository";
import {User} from "../datamodel/User";

/**
 * Service class for users implemented as unit of work
 */
export class UserService {

    public constructor() {
    }

    /**
     * Creates a new user and appends it into the repository
     * @return {Promise<string>} The session token of the new user
     */
    public async createUser(): Promise<string> {
        return new Promise((resolve, reject) => {

            // check, if repositories have been initialized
            if (UserRepository.Instance === undefined) {
                new UserRepository();
            }

            var userRepository: UserRepository = UserRepository.Instance;

            // create the new user
            var user: User = new User();
            userRepository.create(user);

            resolve(user.Token);
        });
    }

    /**
     * Checks, if a provided sessiontoken belongs to a user
     * @param token
     * @returns True, if there exists a user with given sessiontoken, False if not
     */
    public async checkSessiontoken(token: string): Promise<boolean> {
        return new Promise((resolve, reject) => {

            // check, if repositories have been initialized
            if (UserRepository.Instance === undefined) {
                new UserRepository();
            }

            // try to find user with given token
            const user: User | undefined = UserRepository.Instance.getAll().find(
                user => user.Token === token
            );

            resolve(user !== undefined);
        });
    }
}