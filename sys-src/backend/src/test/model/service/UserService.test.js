import {UserService} from "../../../model/service/UserService";
import {UserRepository} from "../../../model/repository/UserRepository";

class MockUserRepository extends UserRepository {
    static resetInstance() {
        if (UserRepository.instance) {
            UserRepository.instance = undefined;
        }
    }
}

describe('UserService', () => {
    let service;

    describe('Existing MockUserRepository', () => {
        beforeEach(() => {
            new MockUserRepository();
            service = new UserService();
        });
        test('Check return value of function createUser()', () => {
            // act
            service.createUser().then((token) => {

                // assert
                expect(token).toBeDefined();
                expect(typeof token).toBe('string');
            });
        });
        test('Check, if user is added to repository after executing createUser()', () => {
            // act
            service.createUser().then((token) => {

                // assert
                expect(MockUserRepository.Instance.getAll().length).toBe(1)
            });
        });
        test('Check, if checkSessionToken returns true, when token belongs to a user', async () => {
            // arrange
            var token = await service.createUser();

            // act
            service.checkSessiontoken(token).then((exists) => {

                // assert
                expect(exists).toBe(true);
            })
        });
        test('Check, if checkSessiontoken returns false, when token does not belong to a user', async () => {
            // arrange
            var token = await service.createUser();

            // act
            service.checkSessiontoken(token + "1").then((exists) => {

                // assert
                expect(exists).toBe(false);
            })
        });
        test('Check, if checkSessionToken returns false, when no user exists', () => {
            // act
            service.checkSessiontoken("kfjhawfuh1").then((exists) => {

                // assert
                expect(exists).toBe(false);
            })
        });
    });

    describe('MockUserRepository does not yet exist', () => {
        beforeEach(() => {
            MockUserRepository.resetInstance();
            service = new UserService();
        });
        test('Check return value of function createUser()', () => {
            // act
            service.createUser().then((token) => {

                // assert
                expect(token).toBeDefined();
                expect(typeof token).toBe('string');
            });
        });
        test('Check, if user is added to repository after executing createUser()', () => {
            // act
            service.createUser().then((token) => {

                // assert
                expect(MockUserRepository.Instance).toBeDefined();
                expect(MockUserRepository.Instance.getAll().length).toBe(1)
            });
        });
        test('Check, if checkSessionToken returns true, when token belongs to a user', async () => {
            // arrange
            var token = await service.createUser();

            // act
            service.checkSessiontoken(token).then((exists) => {

                // assert
                expect(exists).toBe(true);
            })
        });
        test('Check, if checkSessiontoken returns false, when token does not belong to a user', async () => {
            // arrange
            var token = await service.createUser();

            // act
            service.checkSessiontoken(token + "1").then((exists) => {

                // assert
                expect(exists).toBe(false);
            })
        });
        test('Check, if checkSessionToken returns false, when no user exists', () => {
            // act
            service.checkSessiontoken("kfjhawfuh1").then((exists) => {

                // assert
                expect(exists).toBe(false);
            })
        });
    });
});