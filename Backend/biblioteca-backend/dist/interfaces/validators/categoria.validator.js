"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.idCategoriaValidator = exports.updateCategoriaValidator = exports.createCategoriaValidator = void 0;
const express_validator_1 = require("express-validator");
exports.createCategoriaValidator = [
    (0, express_validator_1.body)('nombre')
        .notEmpty().withMessage('El nombre es requerido')
        .isString().withMessage('El nombre debe ser texto')
        .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    (0, express_validator_1.body)('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser texto')
];
exports.updateCategoriaValidator = [
    (0, express_validator_1.param)('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt(),
    (0, express_validator_1.body)('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser texto')
        .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    (0, express_validator_1.body)('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser texto')
];
exports.idCategoriaValidator = [
    (0, express_validator_1.param)('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];
