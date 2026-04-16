"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.idReservaValidator = exports.createReservaValidator = void 0;
const express_validator_1 = require("express-validator");
exports.createReservaValidator = [
    (0, express_validator_1.body)('usuarioId')
        .notEmpty().withMessage('usuarioId es requerido')
        .isInt().withMessage('usuarioId debe ser un número entero'),
    (0, express_validator_1.body)('libroId')
        .notEmpty().withMessage('libroId es requerido')
        .isInt().withMessage('libroId debe ser un número entero'),
    (0, express_validator_1.body)('fechaDevolucionEsperada')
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
exports.idReservaValidator = [
    (0, express_validator_1.param)('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];
