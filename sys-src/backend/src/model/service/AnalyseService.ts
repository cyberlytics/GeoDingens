import {AnalyseRepository} from "../repository/AnalyseRepository";
import {UserRepository} from "../repository/UserRepository";
import {Analyse} from "../datamodel/Analyse";
import {User} from "../datamodel/User";
import {UserService} from "./UserService";
import {Data} from "../datamodel/Data";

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
    public createAnalyse(name : string, token : string, dataId : string): Analyse {
            var analyse : Analyse;
            // check, if repositories have been initialized
            if (AnalyseRepository.Instance === undefined) {
                new AnalyseRepository();
            }

            //let user = UserRepository.Instance.getUserbyToken(token);
            let user = new User()
            var analyseRepository: AnalyseRepository = AnalyseRepository.Instance;

            // create the new user

            analyse =  new Analyse(name, user, dataId);
            analyseRepository.create(analyse);
            return analyse;
            }


}