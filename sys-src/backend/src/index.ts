import express, { Request, Response } from 'express';
const bodyParser = require("body-parser")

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

app.get('/', (req: Request, res: Response) => {
    res.send('Hello ExpressJs')
});

// listening on port
app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on port ${port}`);
});
