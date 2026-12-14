import { UserService } from './services/user.service.js';

export class UserController {
    #userService;

    constructor(userService = new UserService()) {
        this.#userService = userService;
    }

    create = async (req, res, next) => {
        try {
            const user = await this.#userService.createUser(req.body);
            res.status(201).json(user);
        } catch (err) {
            next(err);
        }
    };

    getAll = async (req, res, next) => {
        try {
            const users = await this.#userService.getAllUsers();
            res.json(users);
        } catch (err) {
            next(err);
        }
    };

    getById = async (req, res, next) => {
        try {
            const result = await this.#userService.getUserById(Number(req.params.id));
            if (!result) return res.status(404).json({ message: 'User not found' });
            res.json(result);
        } catch (err) {
            next(err);
        }
    };

    update = async (req, res, next) => {
        try {
            const updated = await this.#userService.updateUser(Number(req.params.id), req.body);
            if (!updated) return res.status(404).json({ message: 'User not found' });
            res.json(updated);
        } catch (err) {
            next(err);
        }
    };

    delete = async (req, res, next) => {
        try {
            const deleted = await this.#userService.deleteUser(Number(req.params.id));
            if (!deleted) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User deleted', user: deleted });
        } catch (err) {
            next(err);
        }
    };
}
