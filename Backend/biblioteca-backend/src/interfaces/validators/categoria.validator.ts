import { body, param } from 'express-validator';

export const createCategoriaValidator = [
    body('nombre')
        .notEmpty().withMessage('El nombre es requerido')
        .isString().withMessage('El nombre debe ser texto')
        .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    body('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser texto')
];

export const updateCategoriaValidator = [
    param('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt(),
    body('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser texto')
        .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    body('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser texto')
];

export const idCategoriaValidator = [
    param('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];