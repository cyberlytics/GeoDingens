import {UserRepository} from "../../../model/repository/UserRepository";
import {User} from "../../../model/datamodel/User";


describe('UserRepository', () => {
    let user1;
    let user2;

    beforeEach(() => {
        new UserRepository();
        user1 = new User();
        user2 = new User();
    });
    test('Check for correctly initialized singleton Instance', () => {
        // assert
        expect(UserRepository.Instance).toBeDefined();
        expect(UserRepository.Instance).toBeInstanceOf(UserRepository);
    });
    test('Check for correct user creation', () => {
        // act
        UserRepository.Instance.create(user1);

        // assert
        expect(UserRepository.Instance.getAll().length).toBe(1);
        expect(UserRepository.Instance.getAll()).toContain(user1);
    });
    test('Check for correct user deletion', () => {
        // arrange
        UserRepository.Instance.create(user1);
        UserRepository.Instance.create(user2);

        // act
        UserRepository.Instance.delete(user1);

        // assert
        expect(UserRepository.Instance.getAll().length).toBe(1);
        expect(UserRepository.Instance.getAll()).toContain(user2);
        expect(UserRepository.Instance.getAll()).not.toContain(user1);
    });
    test('Check for correct return of all users', () => {
        // arrange
        UserRepository.Instance.create(user1);
        UserRepository.Instance.create(user2);

        // act
        var users = UserRepository.Instance.getAll();

        // assert
        expect(users.length).toBe(2);
        expect(users).toContainEqual(user1);
        expect(users).toContainEqual(user2);
    });
});