import {User} from "./User";

export class Analyse{
    private id : string;
    private name : string;
    private user : User;

    constructor(name : string, user : User) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.user = user;
    }

    get Name(): string {
        return this.name;
    }
    get Id(): string {
        return this.id;
    }

}