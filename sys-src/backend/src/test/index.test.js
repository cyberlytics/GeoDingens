
const request = require('supertest');
const { app } = require("../index")
const {AnalyseRepository} = require("../model/repository/AnalyseRepository");
const {Analyse} = require("../model/datamodel/Analyse");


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
    });
});

