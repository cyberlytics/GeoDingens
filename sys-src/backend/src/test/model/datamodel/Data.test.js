import {Data} from "../../../model/datamodel/Data";
import {geoJsonExample01} from "../../csv_test_files/GeoJSONExamples";

describe('Data', () => {

    test('Check correct return of \'Columns\' when defined', () => {
        // arrange
        let data = new Data(
            JSON.parse(geoJsonExample01),
            undefined)

        // act
        let columns = data.Columns;

        // assert
        expect(columns).toBeDefined();
        expect(columns.length).toBe(2);
        expect(columns).toContain("name");
        expect(columns).toContain("population");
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