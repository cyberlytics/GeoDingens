import express, { Request, Response } from 'express';
import {UserService} from "./model/service/UserService";
import {Analyse} from "./model/datamodel/Analyse";
import {AnalyseService} from "./model/service/AnalyseService";
import {UserRepository} from "./model/repository/UserRepository";
import {AnalyseRepository} from "./model/repository/AnalyseRepository";
import {DataRepository} from "./model/repository/DataRepository";
import {Data} from "./model/datamodel/Data";
import {DataService} from "./model/service/DataService";
const bodyParser = require("body-parser")

// 
const { spawn } = require("child_process")

// initialize express
const app = express();

const port: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;

const cors = require("cors");
app.use(cors())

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

app.post('/Import/csv', jsonParser, (req: Request, res: Response) => {
	// userinputs need to be valid 
	if (req.body.csv_as_string != undefined && req.body.column_X_coordinate != undefined && req.body.column_Y_coordinate != undefined) {
		
		// execute python function
		const pythonProcess = spawn('python3', ['./importCSV.py']);

		// send input to python process
		pythonProcess.stdin.write(req.body.csv_as_string);
		pythonProcess.stdin.write(req.body.column_X_coordinate);
		pythonProcess.stdin.write(req.body.column_Y_coordinate);
		pythonProcess.stdin.end();

		// receive results from python process
		pythonProcess.stdout.on('data', (data:any) => {
			res.status(200).send(JSON.parse(data.toString()));
		});
	
	} else {
		res.status(400).send("An error occurred while trying to execute a python function");
	}
});

// listening on port
app.listen(port, '0.0.0.0', (): void => {
    console.log(`Server listening on port ${port}`);
});

//add analyse and get id of analyse object
app.post('/analyse/add', (req: Request, res: Response): void => {
   let analyse: Analyse = new AnalyseService().createAnalyse(req.body.name, req.body.token)
    res.status(200).json(analyse)

});

//get list of all analyses
app.get('/analyse/all', (req: Request, res: Response): void => {
    res.status(200).send(UserRepository.Instance.getAll())
});

//get analyse-object by id
app.post('/analyse/[id]', (req: Request, res: Response): void => {
    let id: string = req.body.analyseId;
    res.status(200).send(AnalyseRepository.Instance.getAnalysebyId(id))
});

//get data
app.post('/data/[id]', (req: Request, res: Response): void => {
    let id: string = req.body.dataId;
    res.status(200).send(DataRepository.Instance.getDatabyId(id))
});

// add data
app.post('/data/add', (req: Request, res: Response): void => {
    let geodata : JSON = req.body.geodata;
    res.status(200).send(new DataService().createData(geodata, req.body.analyseID, req.body.token))
});


