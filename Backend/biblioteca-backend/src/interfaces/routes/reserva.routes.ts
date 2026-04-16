import { Router } from 'express';
import { ReservaController } from '../controllers/Reserva.controller';
import { createReservaValidator, idReservaValidator } from '../validators/reserva.validator';
import { validateRequest } from '../middlewares/validation.middleware';

export const createReservaRoutes = (reservaController: ReservaController) => {
    const router = Router();

    router.post(
        '/',
        createReservaValidator,
        validateRequest,
        reservaController.create
    );

    router.get('/', reservaController.findAll);

    router.get('/usuario/:usuarioId', reservaController.findByUsuario);

    router.put(
        '/:id/cancelar',
        idReservaValidator,
        validateRequest,
        reservaController.cancelar
    );

    router.put(
        '/:id/devolver',
        idReservaValidator,
        validateRequest,
        reservaController.devolver
    );

    return router;
};