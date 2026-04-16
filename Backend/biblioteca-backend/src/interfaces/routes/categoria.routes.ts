import { Router } from 'express';
import { CategoriaController } from '../controllers/Categoria.controller';
import { createCategoriaValidator, updateCategoriaValidator, idCategoriaValidator } from '../validators/categoria.validator';
import { validateRequest } from '../middlewares/validation.middleware';

export const createCategoriaRoutes = (categoriaController: CategoriaController) => {
    const router = Router();

    router.post(
        '/',
        createCategoriaValidator,
        validateRequest,
        categoriaController.create
    );

    router.get('/', categoriaController.findAll);

    router.get(
        '/:id',
        idCategoriaValidator,
        validateRequest,
        categoriaController.findById
    );

    router.put(
        '/:id',
        updateCategoriaValidator,
        validateRequest,
        categoriaController.update
    );

    router.delete(
        '/:id',
        idCategoriaValidator,
        validateRequest,
        categoriaController.delete
    );

    return router;
};