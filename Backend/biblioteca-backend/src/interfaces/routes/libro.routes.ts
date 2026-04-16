import { Router } from 'express';
import { LibroController } from '../controllers/Libro.controller';
import { createLibroValidator, updateLibroValidator, idLibroValidator } from '../validators/libro.validator';
import { validateRequest } from '../middlewares/validation.middleware';

export const createLibroRoutes = (libroController: LibroController) => {
    const router = Router();

    router.post(
        '/',
        createLibroValidator,
        validateRequest,
        libroController.create
    );

    router.get('/', libroController.findAll);

    router.get('/disponibles', libroController.findDisponibles);

    router.get(
        '/:id',
        idLibroValidator,
        validateRequest,
        libroController.findById
    );

    router.put(
        '/:id',
        updateLibroValidator,
        validateRequest,
        libroController.update
    );

    router.delete(
        '/:id',
        idLibroValidator,
        validateRequest,
        libroController.delete
    );

    return router;
};