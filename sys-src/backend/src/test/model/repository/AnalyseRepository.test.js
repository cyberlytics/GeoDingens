import {AnalyseRepository} from "../../../model/repository/AnalyseRepository";
import {Analyse} from "../../../model/datamodel/Analyse";


describe('AnalyseRepository', () => {
    let analyse1;
    let analyse2;
    let analyse3;

    beforeEach(() => {
        new AnalyseRepository();
        analyse1 = new Analyse();
        analyse2 = new Analyse();
        analyse3 = new Analyse();
    });
    test('Check for correctly initialized singleton Instance', () => {
        // assert
        expect(AnalyseRepository.Instance).toBeDefined();
        expect(AnalyseRepository.Instance).toBeInstanceOf(AnalyseRepository);
    });
    test('Check for correct analyse creation', () => {
        // act
        AnalyseRepository.Instance.create(analyse1);

        expect(AnalyseRepository.Instance.getAll().length).toBe(1);
        expect(AnalyseRepository.Instance.getAll()).toContain(analyse1);

    });
    test('Check for correct analyse deletion', () => {
        // arrange
        AnalyseRepository.Instance.create(analyse1);
        AnalyseRepository.Instance.create(analyse2);

        // act
        AnalyseRepository.Instance.delete(analyse2);

        // assert
        expect(AnalyseRepository.Instance.getAll().length).toBe(1);
        expect(AnalyseRepository.Instance.getAll()).toContain(analyse1);
        expect(AnalyseRepository.Instance.getAll()).not.toContain(analyse2);
    });
    test('Check for correct return of all analyses', () => {
        // arrange
        AnalyseRepository.Instance.create(analyse1);
        AnalyseRepository.Instance.create(analyse2);
        AnalyseRepository.Instance.create(analyse3)

        // act
        var analyses = AnalyseRepository.Instance.getAll();

        // assert
        expect(analyses.length).toBe(3);
        expect(analyses).toContainEqual(analyse1);
        expect(analyses).toContainEqual(analyse2);
        expect(analyses).toContainEqual(analyse3);
    });

    test('Test method getAnalysebyId', () => {
        // arrange
        AnalyseRepository.Instance.create(analyse1);
        AnalyseRepository.Instance.create(analyse2);
        AnalyseRepository.Instance.create(analyse3)

        // act
        var analyse = AnalyseRepository.Instance.getAnalysebyId(analyse1.Id);

        // assert
        expect(analyse).toBeInstanceOf(Analyse);
        expect(analyse.Id).toEqual(analyse1.Id);

    });
});