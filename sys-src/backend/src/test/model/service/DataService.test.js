import {DataRepository} from "../../../model/repository/DataRepository";
import {DataService} from "../../../model/service/DataService";
import {Data} from "../../../model/datamodel/Data";
import {Analyse} from "../../../model/datamodel/Analyse";
import {User} from "../../../model/datamodel/User";

class MockDataRepository extends DataRepository {
    static resetInstance() {
        if (DataRepository.instance) {
            DataRepository.instance = undefined;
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
            new MockDataRepository();
            service = new DataService();
        });

        test('Check function getDataForAnalysis with existing analysisId and data to return the correct data', async () => {
            // arrange
            let user = new MockUser();
            let analysis1 = new Analyse("Analysis1", user);
            let analysis2 = new Analyse("Analysis2", user);
            let data1 = new Data({}, analysis1, user);
            let data2 = new Data({}, analysis2, user);

            MockDataRepository.Instance.create(data1);
            MockDataRepository.Instance.create(data2);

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
    })
});