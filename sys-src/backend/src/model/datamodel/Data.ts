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

    get Columns (): string[] {
        if (this.geodata.hasOwnProperty("schema")) {
            // @ts-ignore
            return this.geodata["schema"].map(item => item.name);
        }

        return [];
    }
}