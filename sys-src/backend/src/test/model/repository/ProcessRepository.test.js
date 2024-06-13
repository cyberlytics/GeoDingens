import {ProcessRepository} from "../../../model/repository/ProcessRepository";
import {Process} from "../../../model/datamodel/Process";
import {User} from "../../../model/datamodel/User";

class MockProcess extends Process {

    constructor() {
        super();
    }
}

describe('ProcessRepository', () => {
    let process1;
    let process2;

    beforeEach(() => {
        new ProcessRepository();
        process1 = new MockProcess();
        process2 = new MockProcess();
    });

    test('Check correctly initialized singleton Instance', () => {
        // assert
        expect(ProcessRepository.Instance).toBeDefined();
        expect(ProcessRepository.Instance).toBeInstanceOf(ProcessRepository);
    });
    test('Check for correct process creation', () => {
        // act
        ProcessRepository.Instance.create(process1);

        // assert
        expect(ProcessRepository.Instance.getAll().length).toBe(1);
        expect(ProcessRepository.Instance.getAll()).toContain(process1);
    });
    test('Check for correct process deletion', () => {
        // arrange
        ProcessRepository.Instance.create(process1);
        ProcessRepository.Instance.create(process2);

        // act
        ProcessRepository.Instance.delete(process1);

        expect(ProcessRepository.Instance.getAll().length).toBe(1);
        expect(ProcessRepository.Instance.getAll()).toContain(process2);
        expect(ProcessRepository.Instance.getAll()).not.toContain(process1);
    });
    test('Check for correct return of all processes', () => {
        // arrange
        ProcessRepository.Instance.create(process1);
        ProcessRepository.Instance.create(process2);

        // act
        let processes = ProcessRepository.Instance.getAll();

        // assert
        expect(processes.length).toBe(2);
        expect(processes).toContainEqual(process1);
        expect(processes).toContainEqual(process2);
    })
})