// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: User.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

/**
 * Represents a user in a currently running session. No connection to a real
 * user. A real user may have multiple running sessions, represented by multiple
 * User instances.
 */
export class User {

    private token: string;


    public constructor () {

        this.token = crypto.randomUUID()
    }

    get Token(): string {
        return this.token;
    }
}