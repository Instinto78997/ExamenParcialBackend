"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.idLibroValidator = exports.updateLibroValidator = exports.createLibroValidator = void 0;
const express_validator_1 = require("express-validator");
exports.createLibroValidator = [
    (0, express_validator_1.body)('titulo')
        .notEmpty().withMessage('El título es requerido')
        .isString().withMessage('El título debe ser texto')
        .isLength({ min: 3, max: 200 }).withMessage('El título debe tener entre 3 y 200 caracteres'),
    (0, express_validator_1.body)('isbn')
        .notEmpty().withMessage('El ISBN es requerido')
        .isString().withMessage('El ISBN debe ser texto'),
    (0, express_validator_1.body)('anoPublicacion')
        .isInt({ min: 1000, max: new Date().getFullYear() }).withMessage('Año de publicación inválido'),
    (0, express_validator_1.body)('editorial')
        .notEmpty().withMessage('La editorial es requerida')
        .isString().withMessage('La editorial debe ser texto'),
    (0, express_validator_1.body)('portadaUrl')
        .optional({ nullable: true })
        .isURL().withMessage('La portada debe ser una URL valida'),
    (0, express_validator_1.body)('ejemplaresTotal')
        .optional()
        .isInt({ min: 1 }).withMessage('Ejemplares total debe ser mayor a 0'),
    (0, express_validator_1.body)('categoriaId')
        .optional()
        .isInt().withMessage('categoriaId debe ser un número'),
    (0, express_validator_1.body)('autoresIds')
        .optional()
        .isArray().withMessage('autoresIds debe ser un array')
];
exports.updateLibroValidator = [
    (0, express_validator_1.param)('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt(),
    (0, express_validator_1.body)('titulo')
        .optional()
        .isString().withMessage('El título debe ser texto'),
    (0, express_validator_1.body)('isbn')
        .optional()
        .isString().withMessage('El ISBN debe ser texto'),
    (0, express_validator_1.body)('anoPublicacion')
        .optional()
        .isInt({ min: 1000 }).withMessage('Año de publicación inválido'),
    (0, express_validator_1.body)('editorial')
        .optional()
        .isString().withMessage('La editorial debe ser texto'),
    (0, express_validator_1.body)('portadaUrl')
        .optional({ nullable: true })
        .isURL().withMessage('La portada debe ser una URL valida'),
    (0, express_validator_1.body)('ejemplaresTotal')
        .optional()
        .isInt({ min: 1 }).withMessage('Ejemplares total debe ser mayor a 0'),
    (0, express_validator_1.body)('categoriaId')
        .optional()
        .isInt().withMessage('categoriaId debe ser un número')
];
exports.idLibroValidator = [
    (0, express_validator_1.param)('id')
        .isInt().withMessage('ID debe ser un número entero')
        .toInt()
];
