import {DataRepository} from "../../../model/repository/DataRepository";
import {DataService} from "../../../model/service/DataService";
import {Data} from "../../../model/datamodel/Data";
import {Analyse} from "../../../model/datamodel/Analyse";
import {User} from "../../../model/datamodel/User";
import {AnalyseRepository} from "../../../model/repository/AnalyseRepository";
import {UserRepository} from "../../../model/repository/UserRepository";

class MockDataRepository extends DataRepository {
    static resetInstance() {
        if (DataRepository.instance) {
            DataRepository.instance = undefined;
        }
    }
}

class MockAnalyseRepository extends AnalyseRepository {
    static resetInstance() {
        if (AnalyseRepository.instance) {
            AnalyseRepository.instance = undefined;
        }
    }
}

class MockUser extends User {
    constructor() {
        super();
    }
}

describe('DataService', () => {
    let service

    describe('Existing MockDataRepository', () => {
        beforeEach(() => {
            new AnalyseRepository()
            new MockDataRepository();
            service = new DataService();
        });

        test('Check function getDataForAnalysis with existing analysisId and data to return the correct data', async () => {
            // arrange
            let user = new MockUser();
            let data1 = new Data({}, user);
            let data2 = new Data({}, user);
            let analysis1 = new Analyse("Analysis1", user, data1.Id);
            let analysis2 = new Analyse("Analysis2", user, data2.Id);


            MockDataRepository.Instance.create(data1);
            MockDataRepository.Instance.create(data2);
            MockAnalyseRepository.Instance.create(analysis1);
            MockAnalyseRepository.Instance.create(analysis2);

            // act
            expect.assertions(2);
             service.getDataForAnalysis(analysis1.Id).then((result) => {
                 // assert
                 expect(result).toBeDefined();
                 expect(result).toBe(data1);
             });
        });
        test('Check function getDataForAnalysis with no existing data to be rejected', async () => {
            // arrange
            let user = new MockUser();
            let analysis1 = new Analyse("Analysis1", user);

            // act
            service.getDataForAnalysis(analysis1.Id).then((data) => {
                // assert
                expect(false).toBe(true);
            }).catch(() => {
                expect(true).toBe(true);
            });
        });
        test('Check function getDataForAnalysis with no existing analysis to be rejected', async () => {
            // arrange

            // act
            service.getDataForAnalysis("randomAnalysisId234587878").then((data) => {
                // assert
                expect(false).toBe(true);
            }).catch(() => {
                expect(true).toBe(true);
            });
        });
        test('Check function getDataForAnalysis with a wrong analysisId to be rejected', async () => {
            // arrange
            let user = new MockUser();
            let analysis1 = new Analyse("Analysis1", user);
            let analysis2 = new Analyse("Analysis2", user);
            let data1 = new Data({}, analysis1, user);
            let data2 = new Data({}, analysis2, user);

            MockDataRepository.Instance.create(data1);
            MockDataRepository.Instance.create(data2);

            // act
            service.getDataForAnalysis("randomAnalysisId234587878").then((data) => {
                // assert
                expect(false).toBe(true);
            }).catch(() => {
                expect(true).toBe(true);
            });
        });
        test('Check, if data is added to repository after executing createData()', () => {
                //arrange
                let jsonData= {}
                let user = new MockUser();
                new UserRepository()
                UserRepository.Instance.create(user);
                // act
                service.createData(jsonData, user.Token)
                // assert
                expect(MockDataRepository.Instance.getAll().length).toBe(1);
        });
        test('Check, if data has the session token of the right user', () => {
            //arrange
            let jsonData= {} //empty json data
            let user = new MockUser();
            new UserRepository()
            UserRepository.Instance.create(user);
            // act
            let geodata = service.createData(jsonData, user.Token)
            // assert
            expect(geodata).toBeInstanceOf(Data);
            expect(geodata.User.Token).toBe(user.Token);
        });
    })
});