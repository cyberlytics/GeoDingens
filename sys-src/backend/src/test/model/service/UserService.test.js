import {UserService} from "../../../model/service/UserService";
import {UserRepository} from "../../../model/repository/UserRepository";

describe('UserService', () => {
    let service;

    beforeEach(() => {
        new UserRepository();
        service = new UserService();
    });
    test('Should return the new users token as string', () => {
        // act
        service.createUser().then((token) => {

            // assert
            expect(token).toBeDefined();
            expect(typeof token).toBe('string');
        });
    });
    test('New user should be added to repository', () => {
        // act
        service.createUser().then((token) => {

            // assert
            expect(UserRepository.Instance.getAll().length).toBe(1)
        });
    });
});