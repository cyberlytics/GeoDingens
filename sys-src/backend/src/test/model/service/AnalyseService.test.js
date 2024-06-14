import {AnalyseService} from "../../../model/service/AnalyseService";
import {AnalyseRepository} from "../../../model/repository/AnalyseRepository";
import {Analyse} from "../../../model/datamodel/Analyse";

describe('AnalyseService', () => {
    let service;

    beforeEach(() => {
        new AnalyseRepository();
        service = new AnalyseService();
    });
    test('Test, if the analyse has a name', () => {
        let testname = "Testname"
        let token = "Testtoken"
        let dataId = "Testdaten01"
        // act
        let analyse = service.createAnalyse(testname, token, dataId)
        expect(analyse.Name).toBeDefined();
        expect(typeof analyse.Name).toBe('string');
        });

    test('Test, if the analyse has the dataId', () => {
        let testname = "Testname"
        let token = "Testtoken"
        let testdataId = "Testdaten01"
        // act
        let analyse = service.createAnalyse(testname, token, testdataId)
        expect(analyse.GeodataId).toBeDefined();
        expect(typeof analyse.GeodataId).toBe('string');
    });
    test('Test, if the analyse has a string Guid', () => {
        let testname = "Testname"
        let token = "Testtoken"
        let testdataId = "Testdaten01"
        // act
        let analyse = service.createAnalyse(testname, token, testdataId)
        expect(analyse.Id).toBeDefined();
        expect(typeof analyse.Id).toBe('string');
    });
});