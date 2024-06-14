
const request = require('supertest');
const app = require("../index")
const {AnalyseRepository} = require("../model/repository/AnalyseRepository");
const {Analyse} = require("../model/datamodel/Analyse");
describe('Test Routes', () => {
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
        //expect(response.text.json).toBe('hello world');
    });
});

