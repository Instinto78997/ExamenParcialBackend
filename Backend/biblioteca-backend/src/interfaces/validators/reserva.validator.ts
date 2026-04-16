import { body, param } from 'express-validator';

export const createReservaValidator = [
    body('usuarioId')
        .notEmpty().withMessage('usuarioId es requerido')
        .isInt().withMessage('usuarioId debe ser un número entero'),
    body('libroId')
        .notEmpty().withMessage('libroId es requerido')
        .isInt().withMessage('libroId debe ser un número entero'),
    body('fechaDevolucionEsperada')
        .notEmpty().withMessage('fechaDevolucionEsperada es requerida')
        .isISO8601().withMessage('Formato de fecha inválido')
        .custom((value) => {
            const fecha = new Date(value);
            const hoy = new Date();
            if (fecha <= hoy) {
                throw new Error('La fecha de devolución debe ser futura');
            }
            return true;
        })
];

export const idReservaValidator = [
    param('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];