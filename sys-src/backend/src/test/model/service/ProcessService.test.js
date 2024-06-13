import {ProcessRepository} from "../../../model/repository/ProcessRepository";
import {ProcessService} from "../../../model/service/ProcessService";
import {Process} from "../../../model/datamodel/Process";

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
    })
});