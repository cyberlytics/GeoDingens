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
    public createUser(): Promise<string> {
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
}