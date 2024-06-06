import express, { Request, Response } from 'express';
import {UserService} from "./model/service/UserService";
const bodyParser = require("body-parser")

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

// listening on port
app.listen(port, '0.0.0.0', (): void => {
    console.log(`Server listening on port ${port}`);
});

//add analyse and get new list of all
app.post('/analyse/add', (req: Request, res: Response): void => {
    new UserService().createUser().then((result: string) => {
        res.status(200).json({
            "token": result
        });
    });
});