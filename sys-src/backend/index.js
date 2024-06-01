const express = require("express");
const bodyParser = require("body-parser")

const app = express();

const port = process.env.PORT || 3000

const cors = require("cors");
app.use(cors())

const { spawn } = require("child_process")

// create parsers
var jsonParser = bodyParser.json() 			// application/json
//var textParser = bodyParser.raw({ type: 'text/plain' })	// text/plain

// routes
/*
app.all('/', (req, res, next) => {
	// make sure to allow cors from my own device for all requests
	res.header("Access-Control-Allow-Origin", "*");
	next();
});
*/

app.post('/Import/csv', jsonParser, (request_csv, request_x_column, request_y_column, res) => {
	// VH: condition with request_x_column and request_y_column correctly implemented?
	if (request_csv.body != undefined && request_csv.body.text != undefined && request_x_column.body.text != undefined && request_y_column.body.text != undefined) {
		
		// execute python function
		const pythonProcess = spawn('python3', ['./importCSV.py']);

		// send input to python process
		pythonProcess.stdin.write(request_csv.body.text);
		pythonProcess.stdin.write(request_x_column.body.text); // VH: correctly implemented?
		pythonProcess.stdin.write(request_y_column.body.text); // VH: correctly implemented?
		pythonProcess.stdin.end();

		// receive results from python process
		pythonProcess.stdout.on('data', (data) => {
			res.status(200).send(JSON.parse(data.toString()));
		});
	
	} else {
		res.status(400).send("An error occurred while trying to execute a python function");
	}
});

// listening on port
/*
app.listen(port, '0.0.0.0', () => {
	console.log(`Server listening on port ${port}`);
});
*/