import { Router } from 'express';
import { UserController } from './user.controller.js';

export class UserRoute {
    #router;
    #userController;

    constructor(userController = new UserController()) {
        this.#router = Router();
        this.#userController = userController;
        this.#registerRoutes();
    }

    #registerRoutes() {
        this.#router.post('/', this.#userController.create);
        this.#router.get('/', this.#userController.getAll);
        this.#router.get('/:id', this.#userController.getById);
        this.#router.patch('/:id', this.#userController.update);
        this.#router.delete('/:id', this.#userController.delete);
    }

    getRouter() {
        return this.#router;
    }
}
