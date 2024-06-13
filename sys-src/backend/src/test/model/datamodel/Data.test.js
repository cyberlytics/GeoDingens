import {beforeEach} from "node:test";
import {Data} from "../../../model/datamodel/Data";

describe('Data', () => {

    test('Check correct return of \'Columns\' when defined', () => {
        // arrange
        let data = new Data(
            {"schema":
                    [{"name":"Test"},
                    {"name":"Test2"}],
                "data":
                    [{  "Test":"TestDaten",
                        "Test2": "TestDaten2"},
                        {"Test":"Test2Daten",
                        "Test2": "Test2Daten2"}]},
            undefined,
            undefined,
        )

        // act
        let columns = data.Columns;

        // assert
        expect(columns).toBeDefined();
        expect(columns.length).toBe(2);
        expect(columns).toContain("Test");
        expect(columns).toContain("Test2");
    });

    test('Check not throwing an error for \'Columns\' when schema is not defined', () => {
        // arrange
        let data = new Data(
            {"data":
                    [{  "Test":"TestDaten",
                        "Test2": "TestDaten2"},
                        {"Test":"Test2Daten",
                        "Test2": "Test2Daten2"}]},
            undefined,
            undefined,
        )

        // act
        let columns = data.Columns;

        // assert
        expect(columns).toBeDefined();
        expect(columns.length).toBe(0);
    });
});