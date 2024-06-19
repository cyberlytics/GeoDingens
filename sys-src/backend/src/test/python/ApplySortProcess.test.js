import {pythonCommand} from "../../index";
import {spawn} from "child_process";
import {geoJsonExample01} from "../csv_test_files/GeoJSONExamples";


describe('ApplySortProcess', () => {

    const { spawn } = require('child_process');
    const url = './src/python/ApplySortProcess.py';
    let pythonProcess;

    test('Check, if returns an error, when sending too many arguments', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        pythonProcess = spawn(pythonCommand, [
            url,
            "randomData",
            "randomColumn",
            "randomOrder",
            "tooMuchArgument"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(1);
            expect(stdoutHandler).toBeCalledTimes(0);
            expect(errorHandler).toBeCalledTimes(0);

            expect(stderrHandler).toHaveBeenCalledWith("Error: Number of arguments didn't match necessary count of 4");
        });
    });

    test('Check, if returns an error, when sending too few arguments', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        pythonProcess = spawn(pythonCommand, [
            url,
            "randomData",
            "randomColumn"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(1);
            expect(stdoutHandler).toBeCalledTimes(0);
            expect(errorHandler).toBeCalledTimes(0);

            expect(stderrHandler).toHaveBeenCalledWith("Error: Number of arguments didn't match necessary count of 4");
        });
    });

    test('Check, if returns an error, when order isn\'t either \'ascending\' or \'descending\'', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        pythonProcess = spawn(pythonCommand, [
            url,
            geoJsonExample01,
            "population",
            "wrongOrderString"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(1);
            expect(stdoutHandler).toBeCalledTimes(0);
            expect(errorHandler).toBeCalledTimes(0);

            expect(stderrHandler).toHaveBeenCalledWith("Error: Parameter order has to be either 'descending' or 'ascending'");
        });
    });

    test('Check, if returns an error, when given column is not existent', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        const pythonProcess = spawn(pythonCommand, [
            url,
            geoJsonExample01,
            "wrongColumn",
            "ascending"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(1);
            expect(stdoutHandler).toBeCalledTimes(0);
            expect(errorHandler).toBeCalledTimes(0);

            expect(stderrHandler).toHaveBeenCalledWith("Error: The given data has no column named wrongColumn");
        });
    });

    test('Check, if response is correctly sorted ascending', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        const pythonProcess = spawn(pythonCommand, [
            url,
            geoJsonExample01,
            "population",
            "ascending"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(0);
            expect(stdoutHandler).toBeCalledTimes(1);
            expect(errorHandler).toBeCalledTimes(0);

            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())).toHaveProperty("features");
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][0]['properties']['name']).toEqual('1002');
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][1]['properties']['name']).toEqual('1003');
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][2]['properties']['name']).toEqual('1001');
        });
    });

    test('Check, if response is correctly sorted descending', () => {
        const stderrHandler = jest.fn();
        const stdoutHandler = jest.fn();
        const errorHandler = jest.fn();

        const pythonProcess = spawn(pythonCommand, [
            url,
            geoJsonExample01,
            "population",
            "descending"
        ]);

        pythonProcess.on('error', (error) => {
            errorHandler(error.toString());
        });
        pythonProcess.stdout.on('data', (data) => {
            stdoutHandler(data.toString());
        });
        pythonProcess.stderr.on('data', (data) => {
            stderrHandler(data.toString());
        });

        pythonProcess.on('close', () => {
            expect(stderrHandler).toBeCalledTimes(0);
            expect(stdoutHandler).toBeCalledTimes(1);
            expect(errorHandler).toBeCalledTimes(0);

            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())).toHaveProperty("features");
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][0]['properties']['name']).toEqual('1001');
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][1]['properties']['name']).toEqual('1003');
            expect(JSON.parse(stdoutHandler.mock.calls.map(call => call[0]).toString())['features'][2]['properties']['name']).toEqual('1002');
        });
    });
});