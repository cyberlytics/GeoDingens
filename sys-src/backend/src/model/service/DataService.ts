import {AnalyseRepository} from "../repository/AnalyseRepository";
import {UserRepository} from "../repository/UserRepository";
import {Data} from "../datamodel/Data";
import {DataRepository} from "../repository/DataRepository";
import {Analyse} from "../datamodel/Analyse";

/**
 * Service class for data
 */
export class DataService {
    public constructor() {
    }


    //Creates a new data object and appends it into the repository
    public createData(geodata: JSON, token:string): Data {
        var data : Data
        // check, if repositories have been initialized
        if (DataRepository.Instance === undefined) {
            new DataRepository();
        }
        let user = UserRepository.Instance.getUserbyToken(token);
        var analyseRepository: AnalyseRepository = AnalyseRepository.Instance;

        // create the new user

        data =  new Data(geodata, user);
        DataRepository.Instance.create(data)
        return data;
    }

    /**
     * Finds the data that is assigned to a given {@link Analyse}.
     * @param analysisId
     * @returns         A Promise either resolved with the data assigned to the given {@link Analyse} or rejected,
     *                  if there is no data assigned to the {@link Analyse}.
     */
    public getDataForAnalysis (analysisId: string): Promise<Data> {
        return new Promise((resolve, reject) => {

            // check, if repositories have been initialized
            if (AnalyseRepository.Instance === undefined) {
                new AnalyseRepository();
            }
            if (DataRepository.Instance === undefined) {
                new DataRepository();
            }

            let dataId: string= AnalyseRepository.Instance.getAnalysebyId(analysisId).GeodataId;
            let data = DataRepository.Instance.getDatabyId(dataId);
            if (data !== undefined) {
                resolve(data);
            } else {
                reject();
            }
        });
    }
}