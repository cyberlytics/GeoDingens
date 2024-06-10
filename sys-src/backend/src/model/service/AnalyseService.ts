import {AnalyseRepository} from "../repository/AnalyseRepository";
import {UserRepository} from "../repository/UserRepository";
import {Analyse} from "../datamodel/Analyse";
import {User} from "../datamodel/User";
import {UserService} from "./UserService";

/**
 * Service class for analyses
 */
export class AnalyseService {
    public constructor() {
    }

    /**
     * Creates a new user and appends it into the repository
     * @return {Promise<string>} The session token of the new user
     */
    public createAnalyse(name : string, token : string): Promise<string> {
        return new Promise((resolve, reject) => {

            // check, if repositories have been initialized
            if (AnalyseRepository.Instance === undefined) {
                new AnalyseRepository();
            }
            let user = UserRepository.Instance.getUserbyToken(token);
            var analyseRepository: AnalyseRepository = AnalyseRepository.Instance;

            // create the new user
            if (user != undefined){
                var analyse: Analyse = new Analyse(name, user);
                analyseRepository.create(analyse);
                resolve(analyse.Name)
            }

        });
    }
}