import { Router } from 'express';
import { UsuarioController } from '../controllers/Usuario.controller';

export const createUsuarioRoutes = (usuarioController: UsuarioController) => {
    const router = Router();

    router.post('/', usuarioController.create);
    router.get('/', usuarioController.findAll);
    router.get('/:id', usuarioController.findById);

    return router;
};