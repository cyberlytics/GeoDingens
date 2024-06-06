import {User} from "./User";

class Analyse{
    id : BigInteger;
    name : string;
    user : User;
    constructor(id: BigInteger, name :string, user: User) {
        this.id = id;
        this.name = name;
        this.user = user;
    }

}