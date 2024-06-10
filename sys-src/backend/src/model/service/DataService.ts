import {AnalyseRepository} from "../repository/AnalyseRepository";
import {UserRepository} from "../repository/UserRepository";
import {Data} from "../datamodel/Data";
import {DataRepository} from "../repository/DataRepository";

/**
 * Service class for data
 */
export class DataService {
    public constructor() {
    }


    //Creates a new data object and appends it into the repository
    public createData(geodata: JSON, analyseId : string, token:string): Data {
        var data : Data
        // check, if repositories have been initialized
        if (DataRepository.Instance === undefined) {
            new DataRepository();
        }
        let user = UserRepository.Instance.getUserbyToken(token);
        let analyse = AnalyseRepository.Instance.getAnalysebyId(analyseId);
        var analyseRepository: AnalyseRepository = AnalyseRepository.Instance;

        // create the new user

        data =  new Data(geodata, analyse, user);
        DataRepository.Instance.create(data)
        return data;
    }


}