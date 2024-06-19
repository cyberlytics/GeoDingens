import {SortProcess} from "../../../model/datamodel/SortProcess";
import {geoJsonExample01} from "../../csv_test_files/GeoJSONExamples";
import {Order} from "../../../model/enums/Order";

describe('SortProcess', () => {

    test('Check correct implementation of \'applyToData\' when ascending', async () => {
        // arrange
        const errorHandler = jest.fn();
        let err = "";

        let process = new SortProcess(undefined, 'population', Order.Ascending);
        let data = geoJsonExample01;

        // act
        let result = await process.applyToData(JSON.parse(data)).catch((error) => {
            errorHandler(error);
            err += error
        });

        // assert
        expect(errorHandler).toBeCalledTimes(0);

        expect(result).toHaveProperty('features');
        expect(result['features']).toHaveLength(3);
        expect(result['features'][0]).toHaveProperty('properties');
        expect(result['features'][1]).toHaveProperty('properties');
        expect(result['features'][2]).toHaveProperty('properties');


        expect(result['features'][0]['properties']).toHaveProperty('name');
        expect(result['features'][1]['properties']).toHaveProperty('name');
        expect(result['features'][2]['properties']).toHaveProperty('name');

        expect(result['features'][0]['properties']['name']).toEqual('1002');
        expect(result['features'][1]['properties']['name']).toEqual('1003');
        expect(result['features'][2]['properties']['name']).toEqual('1001');
    });

    test('Check correct implementation of \'applyToData\' when descending', async () => {
        // arrange
        const errorHandler = jest.fn();
        let err = "";

        let process = new SortProcess(undefined, 'population', Order.Descending);
        let data = geoJsonExample01;

        // act
        let result = await process.applyToData(JSON.parse(data)).catch((error) => {
            errorHandler(error);
            err += error
        });

        // assert
        expect(errorHandler).toBeCalledTimes(0);

        expect(result).toHaveProperty('features');
        expect(result['features']).toHaveLength(3);
        expect(result['features'][0]).toHaveProperty('properties');
        expect(result['features'][1]).toHaveProperty('properties');
        expect(result['features'][2]).toHaveProperty('properties');


        expect(result['features'][0]['properties']).toHaveProperty('name');
        expect(result['features'][1]['properties']).toHaveProperty('name');
        expect(result['features'][2]['properties']).toHaveProperty('name');

        expect(result['features'][0]['properties']['name']).toEqual('1001');
        expect(result['features'][1]['properties']['name']).toEqual('1003');
        expect(result['features'][2]['properties']['name']).toEqual('1002');
    });
});