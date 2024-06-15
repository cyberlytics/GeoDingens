
const request = require('supertest');
const { app } = require("../index")
const {AnalyseRepository} = require("../model/repository/AnalyseRepository");
const {Analyse} = require("../model/datamodel/Analyse");


describe('Test Routes', () => {
    let analyse1
    let analyse2
    let analyse3

    beforeAll(() => {
        // manuall starting server before running the tests
        const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        // listening on port
        const server = app.listen(port, '0.0.0.0', () => {
            console.log(`Server listening on port ${port}`);
        });
    });
    beforeEach(() => {
        new AnalyseRepository();
        analyse1 = new Analyse();
        analyse2 = new Analyse();
        analyse3 = new Analyse();
    });
    afterAll((done) => {
        // manually closing the server after all tests are finished
        server.close(done);
    });

    analyse1 = new Analyse("test" , null, "test")
    AnalyseRepository.Instance.create(analyse1)
    test('/analyse/all', async () => {
        const response = await request(app).get('/analyse/all');
        expect(response.status).toBe(200);
        app.close();
        //expect(response.text.json).toBe('hello world');
    });
});

