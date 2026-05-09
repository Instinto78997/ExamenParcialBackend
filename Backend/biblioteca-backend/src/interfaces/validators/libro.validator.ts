import { body, param } from 'express-validator';

export const createLibroValidator = [
    body('titulo')
        .notEmpty().withMessage('El título es requerido')
        .isString().withMessage('El título debe ser texto')
        .isLength({ min: 3, max: 200 }).withMessage('El título debe tener entre 3 y 200 caracteres'),
    body('isbn')
        .notEmpty().withMessage('El ISBN es requerido')
        .isString().withMessage('El ISBN debe ser texto'),
    body('anoPublicacion')
        .isInt({ min: 1000, max: new Date().getFullYear() }).withMessage('Año de publicación inválido'),
    body('editorial')
        .notEmpty().withMessage('La editorial es requerida')
        .isString().withMessage('La editorial debe ser texto'),
    body('portadaUrl')
        .optional({ nullable: true })
        .isURL().withMessage('La portada debe ser una URL valida'),
    body('ejemplaresTotal')
        .optional()
        .isInt({ min: 1 }).withMessage('Ejemplares total debe ser mayor a 0'),
    body('categoriaId')
        .optional()
        .isInt().withMessage('categoriaId debe ser un número'),
    body('autoresIds')
        .optional()
        .isArray().withMessage('autoresIds debe ser un array')
];

export const updateLibroValidator = [
    param('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt(),
    body('titulo')
        .optional()
        .isString().withMessage('El título debe ser texto'),
    body('isbn')
        .optional()
        .isString().withMessage('El ISBN debe ser texto'),
    body('anoPublicacion')
        .optional()
        .isInt({ min: 1000 }).withMessage('Año de publicación inválido'),
    body('editorial')
        .optional()
        .isString().withMessage('La editorial debe ser texto'),
    body('portadaUrl')
        .optional({ nullable: true })
        .isURL().withMessage('La portada debe ser una URL valida'),
    body('ejemplaresTotal')
        .optional()
        .isInt({ min: 1 }).withMessage('Ejemplares total debe ser mayor a 0'),
    body('categoriaId')
        .optional()
        .isInt().withMessage('categoriaId debe ser un número')
];

export const idLibroValidator = [
    param('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];
