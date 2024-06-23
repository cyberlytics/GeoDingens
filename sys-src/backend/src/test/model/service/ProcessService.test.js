import {ProcessRepository} from "../../../model/repository/ProcessRepository";
import {ProcessService} from "../../../model/service/ProcessService";
import {Process} from "../../../model/datamodel/Process";
import {Analyse} from "../../../model/datamodel/Analyse";
import {SortProcess} from "../../../model/datamodel/SortProcess";
import {Order} from "../../../model/enums/Order";
import {User} from "../../../model/datamodel/User";

class MockProcessRepository extends ProcessRepository  {
    static resetInstance() {
        if (ProcessRepository.instance) {
            ProcessRepository.instance = undefined;
        }
    }
}

class MockProcess extends Process {

    constructor() {
        super();
    }
}

describe('ProcessService', () => {
    let service;

    describe('Existing MockProcessRepository', () => {
        beforeEach(() => {
            new MockProcessRepository();
            service = new ProcessService();
        });

        test('Check, if a process is added to repository after executing addProcess()', async () => {
            // arrange
            let process = new MockProcess();

            // act
            await service.addProcess(process);

            // assert
            expect(ProcessRepository.Instance.getAll().length).toBe(1);
            expect(ProcessRepository.Instance.getAll()[0]).toBeDefined();
            expect(ProcessRepository.Instance.getAll()[0]).toBe(process);
        });
        test('Check, if \'getProcessesForAnalysis\' returns all processes belonging to an existing analysis', async () => {
            // arrange
            let analysis1 = new Analyse(
                "TestAnalysis",
                new User()
            );
            let analysis2 = new Analyse(
                "TestAnalysis",
                new User()
            );
            let process1 = new SortProcess(analysis1, "TestColumn", Order.Ascending);
            let process2 = new SortProcess(analysis1, "TestColumn", Order.Ascending);
            let process3 = new SortProcess(analysis2, "TestColumn", Order.Ascending);

            await service.addProcess(process1);
            await service.addProcess(process2);
            await service.addProcess(process3);

            // act
            let result = await service.getProcessesForAnalysis(analysis1.Id);

            // arrange
            expect(result).toBeDefined();
            expect(result.length).toBe(2);
            expect(result).toContainEqual(process1);
            expect(result).toContainEqual(process2);
            expect(result).not.toContainEqual(process3);
        })
    });
    test('Check, if \'getProcessesForAnalysis\' returns an empty array, if there is no process stored at all', async () => {
        // arrange
        let analysis1 = new Analyse(
            "TestAnalysis",
            new User()
        );

        // act
        let result = await service.getProcessesForAnalysis(analysis1.Id);

        // arrange
        expect(result).toBeDefined();
        expect(result.length).toBe(0);
    });
    test('Check, if \'getProcessesForAnalysis\' returns an empty array, if there exists no analysis for given id', async () => {
        // arrange
        let analysis1 = new Analyse(
            "TestAnalysis",
            new User()
        );
        let analysis2 = new Analyse(
            "TestAnalysis",
            new User()
        );
        let process1 = new SortProcess(analysis1, "TestColumn", Order.Ascending);
        let process2 = new SortProcess(analysis1, "TestColumn", Order.Ascending);
        let process3 = new SortProcess(analysis2, "TestColumn", Order.Ascending);

        await service.addProcess(process1);
        await service.addProcess(process2);
        await service.addProcess(process3);

        // act
        let result = await service.getProcessesForAnalysis("randomAnalysisId32489724897");

        // arrange
        expect(result).toBeDefined();
        expect(result.length).toBe(0);
    });
    test('Check correct true-positive return value of checkProcessExists()', async () => {
        // arrange
        let process1 = new MockProcess();
        let process2 = new MockProcess();
        MockProcessRepository.Instance.create(process1);
        MockProcessRepository.Instance.create(process2);

        // act
        let result = await service.checkProcessExists(process1.Id);

        // assert
        expect(result).toBe(true);
    });
    test('Check correct true-negative return value of checkProcessExists()', async () => {
        // arrange
        let process1 = new MockProcess();
        let process2 = new MockProcess();
        MockProcessRepository.Instance.create(process1);
        MockProcessRepository.Instance.create(process2);

        // act
        let result = await service.checkProcessExists("randomFalseId1278439758");

        // assert
        expect(result).toBe(false);
    });
    test('Check correct true-negative return value of checkProcessExists() if id is empty', async () => {
        // arrange
        let process1 = new MockProcess();
        let process2 = new MockProcess();
        MockProcessRepository.Instance.create(process1);
        MockProcessRepository.Instance.create(process2);

        // act
        let result = await service.checkProcessExists("");

        // assert
        expect(result).toBe(false);
    });
    test('Check correct true-negative return value of checkProcessExists() if no process exists', async () => {
        // act
        let result = await service.checkProcessExists("randomFalseId1278439758");

        // assert
        expect(result).toBe(false);
    });
    test('Check for correct function of getProcessById()', async () => {
        // arrange
        let process1 = new MockProcess();
        let process2 = new MockProcess();
        MockProcessRepository.Instance.create(process1);
        MockProcessRepository.Instance.create(process2);

        // act
        let result = await service.getProcessById(process1.Id);

        // assert
        expect(result).toBe(process1);
    });
    test('Check for correct function of deleteProcess()', async () => {
        // arrange
        let process1 = new MockProcess();
        let process2 = new MockProcess();
        MockProcessRepository.Instance.create(process1);
        MockProcessRepository.Instance.create(process2);

        // act
        await service.deleteProcess(process1);
        let result1 = await service.checkProcessExists(process1.Id);
        let result2 = await service.checkProcessExists(process2.Id);

        // assert
        expect(result1).toBe(false);
        expect(result2).toBe(true);
    });


    describe('MockUserRepository does not yet exists', () => {
        beforeEach(() => {
            MockProcessRepository.resetInstance();
            service = new ProcessService();
        });

        test('Check, if a process is added to repository after executing addProcess()', async () => {
            // arrange
            let process = new MockProcess();

            // act
            await service.addProcess(process);

            // assert
            expect(ProcessRepository.Instance.getAll().length).toBe(1);
            expect(ProcessRepository.Instance.getAll()[0]).toBeDefined();
            expect(ProcessRepository.Instance.getAll()[0]).toBe(process);
        });
        test('Check correct true-negative return value of checkProcessExists() if no process exists', async () => {
            // act
            let result = await service.checkProcessExists("randomFalseId1278439758");

            // assert
            expect(result).toBe(false);
        });
    })
});