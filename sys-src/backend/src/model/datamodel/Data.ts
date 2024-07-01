import {Analyse} from "./Analyse";
import {User} from "./User";

export class Data{
    private id : string;
    private geodata : JSON;
    private user : User;

    constructor(data:JSON, user : User ){
        this.id = crypto.randomUUID();
        this.geodata = data;
        this.user = user;
    }

    get Id () : string {
        return this.id;
    }

    get User () : User {
        return this.user;
    }

    get Geodata (): JSON {
        return this.geodata;
    }

    get Columns (): string[] {
        // get schema from first row
        // @ts-ignore
        if (this.geodata.hasOwnProperty("features") && this.geodata["features"].length > 0 && this.geodata["features"][0].hasOwnProperty("properties")) {
            // @ts-ignore
            return Object.keys(this.geodata["features"][0]["properties"]);
        }

        return [];
    }
}