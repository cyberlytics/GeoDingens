
const request = require('supertest');
const { app } = require("../index")
const {AnalyseRepository} = require("../model/repository/AnalyseRepository");
const {Analyse} = require("../model/datamodel/Analyse");
const {UserService} = require("../model/service/UserService");
const fs = require('fs');
const {basename} = require("node:path");


describe('Test ExpressJS Routes', () => {
    let server;

    beforeAll(() => {
        // manuall starting server before running the tests
        const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        // listening on port
        server = app.listen(port, '0.0.0.0', () => {});
    });
    afterAll(() => {
        // manually closing the server after all tests are finished
        server.close();
    });

    /*describe('Analyses', () => {
        let analyse1
        let analyse2
        let analyse3

        beforeEach(() => {
            new AnalyseRepository();
            analyse1 = new Analyse();
            analyse2 = new Analyse();
            analyse3 = new Analyse();
        });

        analyse1 = new Analyse("test" , null, "test")
        AnalyseRepository.Instance.create(analyse1)
        test('/analyse/all', async () => {
            const response = await request(app).get('/analyse/all');
            expect(response.status).toBe(200);
            app.close();
            //expect(response.text.json).toBe('hello world');
        });
    });*/

    // preview csv

    describe('Preview', () => {

        describe('/preview/csv', () => {

            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'decimal' : '.',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'datafile'");
            });
            test('Internal error, when missing decimal', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'decimal'");
            });
            test('Internal error, when missing separator', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'decimal' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'separator'");
            });
            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'decimal' : '.',
                        'separator' : ',',});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'dataheader'");
            });


            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : 'id,name,val\n' +
                            '1001,\'BMW\',10\n' +
                            '1002,\'Audi\',8\n' +
                            '1003,\'VW\',2\n' +
                            '1004,\'Mercedes\',1\n' +
                            '1005,\'Porsche\',20',
                        'decimal' : '.',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(200);
                expect(JSON.parse(response.text).hasOwnProperty('schema')).toBe(true);
                expect(JSON.parse(response.text).schema.hasOwnProperty('fields')).toBe(true);
                expect(JSON.parse(response.text).hasOwnProperty('data')).toBe(true);

                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"index","type":"integer"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"id","type":"integer"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"name","type":"string"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"val","type":"integer"});
            });
        });

        describe('/process/delete/:processId', () => {

            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'decimal' : '.',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'datafile'");
            });
            test('Internal error, when missing decimal', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'decimal'");
            });
            test('Internal error, when missing separator', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'decimal' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'separator'");
            });
            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : '',
                        'decimal' : '.',
                        'separator' : ',',});

                expect(response.status).toBe(500);
                expect(response.text).toBe("The request's body is missing the key-pair 'dataheader'");
            });


            test('Internal error, when missing datafile', async () => {
                const response = await request(app)
                    .post('/preview/csv')
                    .send({
                        'datafile' : 'id,name,val\n' +
                            '1001,\'BMW\',10\n' +
                            '1002,\'Audi\',8\n' +
                            '1003,\'VW\',2\n' +
                            '1004,\'Mercedes\',1\n' +
                            '1005,\'Porsche\',20',
                        'decimal' : '.',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(200);
                expect(JSON.parse(response.text).hasOwnProperty('schema')).toBe(true);
                expect(JSON.parse(response.text).schema.hasOwnProperty('fields')).toBe(true);
                expect(JSON.parse(response.text).hasOwnProperty('data')).toBe(true);

                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"index","type":"integer"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"id","type":"integer"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"name","type":"string"});
                expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"val","type":"integer"});
            });
        });
    });


    /*describe('importCSV.py', () => {
        describe('/Import/csv', () => {
            // 1. first file test
            const file_1 = __dirname + "/csv_test_files/sep_coma_dec_point.CSV";
            const name_1 = basename(file_1);
            const csv_string_1 = fs.readFileSync(file_1, "utf8", function(err, data) {
                return data;
            });
            // 1.1. correct inputs
            test('1.1. sep_coma_dec_point read correctly', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);
                //expect(response_user.body.token).toBe(200);
                //expect(response_user.body.Token).toBe(200);

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_1,
                        'csv_as_string' : csv_string_1,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : '.',
                        'separator' : ',',
                        'dataheader' : 'true'});

                expect(response.status).toBe(200);
                //expect(response.text).toBe(200);
                /*
               expect(JSON.parse(response.text).hasOwnProperty('schema')).toBe(true);
               expect(JSON.parse(response.text).schema.hasOwnProperty('fields')).toBe(true);
               expect(JSON.parse(response.text).hasOwnProperty('data')).toBe(true);

               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"index","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"id","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"name","type":"string"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"val","type":"integer"});
               */
            /*});

            // 1.2. incorrect inputs
            test('sep_coma_dec_point decimal and/or separator incorrect', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                const decimal = ',';
                const separator = '.';
                expect(response_user.status).toBe(200);

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_1,
                        'csv_as_string' : csv_string_1,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : decimal,
                        'separator' : separator,
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                var expected_result = "Exception! The value '" + decimal + "' for decimal and/or '" + separator + "' for separator seem to be incorrect!"
                expect(response.text).toContain(expected_result);
            });
            // 2. first file test
            const file_2 = __dirname + "/csv_test_files/sep_semicolon_dec_coma.CSV";
            const name_2 = basename(file_2);
            const csv_string_2 = fs.readFileSync(file_2, "utf8", function(err, data) {
                return data;
            });
            // 2.1. correct inputs
            test('sep_semicolon_dec_coma read correctly', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_2,
                        'csv_as_string' : csv_string_2,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : ',',
                        'separator' : ';',
                        'dataheader' : 'true'});

                expect(response.status).toBe(200);
                //expect(response.status).toBe(200);
                /*
               expect(JSON.parse(response.text).hasOwnProperty('schema')).toBe(true);
               expect(JSON.parse(response.text).schema.hasOwnProperty('fields')).toBe(true);
               expect(JSON.parse(response.text).hasOwnProperty('data')).toBe(true);

               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"index","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"id","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"name","type":"string"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"val","type":"integer"});
               */
            /*});
            // 2.2. incorrect inputs
            test('sep_semicolon_dec_coma separator and decimal have same value', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_2,
                        'csv_as_string' : csv_string_2,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : ';',
                        'separator' : ';',
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                var expected_result = "Exception! Make sure to pass different values for separator and decimal!"
                expect(response.text).toContain(expected_result);
            });
            // 3. first file test
            const file_4 = __dirname + "/csv_test_files/sep_semicolon_dec_point.CSV";
            const name_4 = basename(file_4);
            const csv_string_4 = fs.readFileSync(file_4, "utf8", function(err, data) {
                return data;
            });
            // 3.1. correct inputs
            test('sep_semicolon_dec_point read correctly', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_4,
                        'csv_as_string' : csv_string_4,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : '.',
                        'separator' : ';',
                        'dataheader' : 'true'});

                expect(response.status).toBe(200);
                //expect(response.status).toBe(200);
                /*
               expect(JSON.parse(response.text).hasOwnProperty('schema')).toBe(true);
               expect(JSON.parse(response.text).schema.hasOwnProperty('fields')).toBe(true);
               expect(JSON.parse(response.text).hasOwnProperty('data')).toBe(true);

               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"index","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"id","type":"integer"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"name","type":"string"});
               expect(JSON.parse(response.text).schema.fields).toContainEqual({"name":"val","type":"integer"});
               */
            /*});
            // 3.2. incorrect inputs
            test('sep_semicolon_dec_point incorrect separator', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);
                const decimal = '.';
                const separator = ',';

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_4,
                        'csv_as_string' : csv_string_4,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : decimal,
                        'separator' : separator,
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                //var expected_result = "Exception! The value '" + separator + "' for separator seems to be incorrect!"
                var expected_result = "Exception! The value ',' for separator seems to be incorrect!";
                expect(response.text).toContain(expected_result);
                //expect(response.text).toContain("Exception! The value '");
                //expect(response.text).toContain("' for separator seems to be incorrect!");
            });
            // 3.3. incorrect inputs
            test('sep_semicolon_dec_point.CSV separator cannot be recognized', async () => {
                // get session token
                const response_user = await request(app).get('/session');
                const token = response_user.body.token;
                expect(response_user.status).toBe(200);
                const separator = undefined;

                const response = await request(app)
                    .post('/Import/csv')
                    .send({
                        'sessiontoken' : token, // set session token!!!
                        'name' : name_4,
                        'csv_as_string' : csv_string_4,
                        'column_X_coordinate' : 'Breitengrad',
                        'column_Y_coordinate' : 'Längengrad',
                        'decimal' : '.',
                        'separator' : separator,
                        'dataheader' : 'true'});

                expect(response.status).toBe(500);
                var expected_result = "Exception! The value '" + separator + "' for separator seems to be incorrect!"
                expect(response.text).toContain(expected_result);
            });
        });
    });*/
});

