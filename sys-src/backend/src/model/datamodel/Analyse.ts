import {User} from "./User";
import {Data} from "./Data";

export class Analyse{
    private id : string;
    private name : string;
    private user : User;
    private geodataId : string;

    constructor(name : string, user : User, geodataId : string) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.user = user;
        this.geodataId = geodataId;
    }

    get Name(): string {
        return this.name;
    }
    get Id(): string {
        return this.id;
    }

    get GeodataId(): string{
        return this.geodataId;
    }

}