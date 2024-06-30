import express, { Request, Response } from 'express';
import {UserService} from "./model/service/UserService";
import {Analyse} from "./model/datamodel/Analyse";
import {AnalyseService} from "./model/service/AnalyseService";
import {UserRepository} from "./model/repository/UserRepository";
import {AnalyseRepository} from "./model/repository/AnalyseRepository";
import {DataRepository} from "./model/repository/DataRepository";
import {Data} from "./model/datamodel/Data";
import {DataService} from "./model/service/DataService";
import {SortProcess} from "./model/datamodel/SortProcess";
import {ProcessService} from "./model/service/ProcessService";
import {IProcess} from "./model/datamodel/IProcess";
import {Process} from "./model/datamodel/Process";
import {ProcessRepository} from "./model/repository/ProcessRepository";
const bodyParser = require("body-parser")

// initialize express
export const app = express();

const cors = require("cors");
app.use(cors())

// python processes
const { spawn, execSync } = require("child_process")
export let pythonCommand: string = 'python';
try {
    execSync('python --version', { stdio: 'ignore' });
    pythonCommand = 'python';
} catch (error) {
    try {
        execSync('python3 --version', { stdio: 'ignore' });
        pythonCommand = 'python3';
    } catch (error) {
        throw new Error('Python is not installed or not in PATH');
    }
}

// create parsers
var jsonParser = bodyParser.json() 			// application/json

// routes
app.all('/', (req: Request, res: Response, next) => {
    // make sure to allow cors from my own device for all requests
    res.header("Access-Control-Allow-Origin", "*");
    next();
});

app.get('/', (req: Request, res: Response): void => {
    res.send('Hello ExpressJs')
});

/**
 *  Creates a new user with a unique session token
 *  Request:
 *  Response:   token:  The session token of the newly generated user
 */
app.get('/session', (req: Request, res: Response): void => {
    new UserService().createUser().then((result: string) => {
        res.status(200).json({
            "token": result
        });
    });
});

/**
 * Converts a csv string into geojson format and stores it in a DataRepository
 * Request:     sessiontoken:           Token to identify the user sending the data
 *              name:                   Name of the to be created analysis
 *              csv_as_string:          The content of the csv file to import
 *              column_x_coordinate:    The column containing x-coordinates
 *              column_y_coordinate:    The column containing y-coordinates
 *              decimal:
 *              separator:
 *              dataheader:             Whether the file has a header or not ['true', 'false']
 * Response:    analysisId:             The id of the newly created analysis
 */
app.post('/Import/csv', jsonParser, async (req: Request, res: Response) => {
    // userinputs need to be valid; decimal, seperator and dataheader can be undefined (optional parameters)
    if (req.body.csv_as_string != undefined && req.body.column_X_coordinate != undefined && req.body.column_Y_coordinate != undefined) {

        // check request
        if (req.body === undefined) {
            //console.log(req)
            res.status(500).send("The request is missing a body");
            return;
        }
        if (req.body.name === undefined) {
            res.status(500).send("The request is missing the key-pair 'name'");
            return;
        }
        if (req.body.sessiontoken === undefined) {
            res.status(500).send("There was no session token provided");
            return;
        }
        if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) { // changed to async
            res.status(500).send("The provided session token is not valid");
            return;
        }

        // execute python function
        const pythonProcess = spawn(pythonCommand, ['./importCSV.py',
            req.body.csv_as_string,
            req.body.column_X_coordinate,
            req.body.column_Y_coordinate,
            req.body.decimal,
            req.body.separator,
            req.body.dataheader ? "1" : "0"]);

        // receive results from python process
        pythonProcess.stdout.once('data', (data: any) => {
            //res.status(200).send(data.toString());
            // send exception, that was found in the python code
            if (data.toString().slice(0, 10) == "Exception!") {
                //console.log("Exception " + data.toString());
                res.status(500).send(data.toString());

            } else {
                let dataSource: Data = new DataService().createData(JSON.parse(data.toString()), req.body.sessiontoken); // req.body.token instead of req.bod.sessiontoken
                let analysis: Analyse = new AnalyseService().createAnalyse(req.body.name, req.body.sessiontoken, dataSource.Id);
                res.status(200).json(analysis.Id);
            }
        });

        // error handling
        pythonProcess.stderr.once('data', (data: Buffer) => {
            //console.error(`stderr: ${data.toString()}`);
            res.status(500).send(data.toString())
        });

    } else {
        res.status(500).send("An error occurred while trying to execute a python function");
    }

});

/**
 * Tries to read a csv as json and returns, what it would look like
 * Request:     datafile:   The data to read as string in csv-format
 *              decimal:    The decimal char
 *              separator:  A column separator
 *              dataheader: Whether the csv has a header or not
 * Response:    data:       The sent data converted to a json format
 *              schema:     The columns of the sent data
 */
app.post('/preview/csv', jsonParser, (req: Request, res:Response): void => {

    // check request
    if (req.body === undefined) {
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.datafile === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'datafile'");
        return;
    }
    if (req.body.decimal === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'decimal'");
        return;
    }
    if (req.body.separator === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'separator'");
        return;
    }
    if (req.body.dataheader === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'dataheader'");
        return;
    }

    // execute python function
    const pythonProcess = spawn(pythonCommand, [
        './src/python/PreviewCsv.py',
        req.body.datafile,
        req.body.decimal,
        req.body.separator,
        req.body.dataheader]);

    pythonProcess.once('error', (error: Error) => {
        console.log(error);
        res.status(500).send(`Error spawning python process: ${error.message}`);
        return;
    });

    pythonProcess.stdout.once('data', (data: Buffer) => {
        res.status(200).send(JSON.parse(data.toString()));
        return;
    });

    pythonProcess.stderr.once('data', (data: Buffer) => {
        //console.error(`stderr: ${data.toString()}`);
        res.status(500).send(data.toString());
        return;
    });
});

//add analyse and get id of analyse object
app.post('/analyse/add', jsonParser, (req: Request, res: Response): void => {
   let analyse: Analyse = new AnalyseService().createAnalyse(req.body.name, req.body.token, req.body.dataId)
    res.status(200).json(analyse)

});

//get list of all analyses
app.get('/analyse/all', (req: Request, res: Response): void => {
    if (AnalyseRepository.Instance === undefined) {
        new AnalyseRepository();
    }
    res.status(200).send(AnalyseRepository.Instance.getAll())
});

//get analyse-object by id
app.post('/analyse/id', (req: Request, res: Response): void => {
    let id: string = req.body.analyseId;
    res.status(200).send(AnalyseRepository.Instance.getAnalysebyId(id))
});

//get data
app.post('/data/id', (req: Request, res: Response): void => {
    let id: string = req.body.dataId;
    res.status(200).send(DataRepository.Instance.getDatabyId(id))
});

/**
 * Returns the data for an analysis with all processes applied
 * request:     sessiontoken:       The token applied to a specific user. Used as identification
 * response:    data:               The processed geodata a GeoJSON
 */
app.post('/data/:analysisId/processed/', jsonParser, async (req: Request, res: Response): Promise<void> => {
    // check request
    if (req.body === undefined) {
        //console.log(req)
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.sessiontoken === undefined) {
        res.status(500).send("There was no session token provided");
        return;
    }
    if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) {
        res.status(500).send("The provided session token is not valid");
        return;
    }

    // check if send analysis exists
    if (!await new AnalyseService().checkAnalysisExists(req.params.analysisId)) {
        res.status(500).send("Could not find analysis matching the requested analysisId");
    }

    // iterate over each process and apply it to the original data source
    new ProcessService().getProcessesForAnalysis(req.params.analysisId).then(async (processes: IProcess[]) => {
        let data: Data = await new DataService().getDataForAnalysis(req.params.analysisId);
        let geodata: JSON = data.Geodata;

        for (const process of processes) {

            // determine type of process
            switch (process.constructor.name) {

                case "SortProcess":
                    await (process as SortProcess).applyToData(geodata).then((result: JSON): void => {
                        geodata = result;
                    }).catch((error: string): void => {
                        res.status(500).send("Could not apply filter to data: " + error);
                        return;
                    });
                    break;
            }
        }

        res.status(200).send(geodata);
    });
});

/**
 * Returns the columns of a datasource
 * request:     sessiontoken:       The token applied to a specific user. Used as identification
 * response:    schema:             The columns of the datasource as list of strings
 */
app.post('/data/:analysisId/schema', jsonParser,  async (req: Request, res: Response): Promise<void> => {
    // check request
    if (req.body === undefined) {
        //console.log(req)
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.sessiontoken === undefined) {
        res.status(500).send("There was no session token provided");
        return;
    }
    if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) {
        res.status(500).send("The provided session token is not valid");
        return;
    }

    // check if send analysis exists
    if (!await new AnalyseService().checkAnalysisExists(req.params.analysisId)) {
        res.status(500).send("Could not find analysis matching the requested analysisId");
    }

    new DataService().getDataForAnalysis(req.params.analysisId).then((data: Data) => {
        res.status(200).send(data.Columns);
    }).catch((error: string) => {
        res.status(500).send("No data for analysis with id " + req.params.analysisId + " found");
    });
})

// add data
app.post('/data/add', (req: Request, res: Response): void => {
    let geodata : JSON = req.body.geodata;
    res.status(200).send(new DataService().createData(geodata, req.body.token))
});

/**
 * Adds a new process of type 'sort' to an existing analysis
 * Request:     sessiontoken:   The token applied to a specific user. Used as identification
 *              analysisId:     The id of the analysis, the new process shall be assigned to
 *              column:         The column, by which the data will be sorted
 *              order:          ['ascending', 'descending']. The order of sorting
 * Response:
 */
app.post('/process/sort', jsonParser, async (req: Request, res: Response): Promise<void> => {
    // check request
    if (req.body === undefined) {
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.sessiontoken === undefined) {
        res.status(500).send("There was no session token provided");
        return;
    }
    if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) {
        res.status(500).send("The provided session token is not valid");
        return;
    }

    if (req.body.analysisId === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'analysisId'");
    }
    if (req.body.column === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'column'");
    }
    if (req.body.order === undefined) {
        res.status(500).send("The request's body is missing the key-pair 'order'");
    }
    if (req.body.order !== "ascending" && req.body.order !== "descending") {
        res.status(500).send("The request's value 'order' is not one of the allowed values ['ascending', 'descending']");
    }

    // check if analysis with sent id exists
    if (!await new AnalyseService().checkAnalysisExists(req.body.analysisId)) {
        res.status(500).send("Could not find analysis matching the requested analysisId");
    }

    // create new process and append to repository
    let process: SortProcess = new SortProcess(
        await new AnalyseService().getAnalysisById(req.body.analysisId),
        req.body.column,
        req.body.order);
    await new ProcessService().addProcess(process);

    res.status(200).send();
});

/**
 * Deletes an existing process
 * Request:     sessiontoken:   The token applied to a specific user. Used as identification
 * Response:
 */
app.post('/process/:processId/delete', jsonParser, async (req: Request, res: Response): Promise<void> => {
    // check request
    if (req.body === undefined) {
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.sessiontoken === undefined) {
        res.status(500).send("There was no session token provided");
        return;
    }
    if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) {
        res.status(500).send("The provided session token is not valid");
        return;
    }

    // check if process exists
    if (!await new ProcessService().checkProcessExists(req.params.processId)) {
        res.status(500).send("Could not find process matching the requested processId");
    }

    new ProcessService().getProcessById(req.params.processId).then(async (process: IProcess) => {
        await new ProcessService().deleteProcess(process);
        res.status(200).send();

    }).catch((error: string) => {
        res.status(500).send("There was an error while deleting process: " + error);
    });
});

/**
 * Finds and sends back all processes assigned to a given analysisId
 * Request:     sessiontoken:   The token applied to a specific user. Used as identification
 * Response:    All processes assigned to given analysisId as JSON
 */
app.post('/process/all/:analysisId', jsonParser,  async (req: Request, res: Response): Promise<void> => {
    // check request
    if (req.body === undefined) {
        res.status(500).send("The request is missing a body");
        return;
    }
    if (req.body.sessiontoken === undefined) {
        res.status(500).send("There was no session token provided");
        return;
    }
    if (!await new UserService().checkSessiontoken(req.body.sessiontoken)) {
        res.status(500).send("The provided session token is not valid");
        return;
    }

    // check if send analysis exists
    if (!await new AnalyseService().checkAnalysisExists(req.params.analysisId)) {
        res.status(500).send("Could not find analysis matching the requested analysisId");
    }

    new ProcessService().getProcessesForAnalysis(req.params.analysisId).then((processes: IProcess[]) => {
        res.status(200).json(processes);
    });
});

// Start server, if the backend is started (avoid starting server during testing)
if (require.main === module) {
    const port: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;
    const server = app.listen(port, '0.0.0.0', (): void => {
        console.log(`Server listening on port ${port}`);
    });
}