import {AnalyseRepository} from "../../../model/repository/AnalyseRepository";
import {AnalyseService} from "../../../model/service/AnalyseService";
import {Analyse} from "../../../model/datamodel/Analyse";
import {User} from "../../../model/datamodel/User";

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

describe('AnalyseService', () => {
    let service;

    describe('Existing MockAnalyseRepository', () => {
        beforeEach(() => {
            new MockAnalyseRepository();
            service = new AnalyseService();
        });

        test('Check correct true-positive return value of checkAnalysisExists()', async () => {
            // arrange
            let analysis1 = new Analyse("Analysis1", new MockUser);
            let analysis2 = new Analyse("Analysis2", new MockUser);
            MockAnalyseRepository.Instance.create(analysis1);
            MockAnalyseRepository.Instance.create(analysis2);

            // act
            let result = await service.checkAnalysisExists(analysis1.Id);

            // assert
            expect(result).toBe(true);
        });
        test('Check correct true-negative return value of checkAnalysisExists()', async () => {
            // arrange
            let analysis1 = new Analyse("Analysis1", new MockUser);
            let analysis2 = new Analyse("Analysis2", new MockUser);
            MockAnalyseRepository.Instance.create(analysis1);
            MockAnalyseRepository.Instance.create(analysis2);

            // act
            let result = await service.checkAnalysisExists("randomFalseId1278439758");

            // assert
            expect(result).toBe(false);
        });
        test('Check correct true-negative return value of checkAnalysisExists() if id is empty', async () => {
            // arrange
            let analysis1 = new Analyse("Analysis1", new MockUser);
            let analysis2 = new Analyse("Analysis2", new MockUser);
            MockAnalyseRepository.Instance.create(analysis1);
            MockAnalyseRepository.Instance.create(analysis2);

            // act
            let result = await service.checkAnalysisExists("");

            // assert
            expect(result).toBe(false);
        });
        test('Check correct true-negative return value of checkAnalysisExists() if no analysis exists', async () => {
            // act
            let result = await service.checkAnalysisExists("randomFalseId1278439758");

            // assert
            expect(result).toBe(false);
        });
        test('Check for correct function of getAnalysisById()', async () => {
            // arrange
            let analysis1 = new Analyse("Analysis1", new MockUser);
            let analysis2 = new Analyse("Analysis2", new MockUser);
            MockAnalyseRepository.Instance.create(analysis1);
            MockAnalyseRepository.Instance.create(analysis2);

            // act
            let result = await service.getAnalysisById(analysis1.Id);

            // assert
            expect(result).toBe(analysis1);
        })
    });

    describe('MockAnalyseRepository does not yet exist', () => {
        beforeEach(() => {
            MockAnalyseRepository.resetInstance();
            service = new AnalyseService();
        });

        test('Check correct true-negative return value of checkAnalysisExists() if no analysis exists', async () => {
            // act
            let result = await service.checkAnalysisExists("randomFalseId1278439758");

            // assert
            expect(result).toBe(false);
        });
    });
});