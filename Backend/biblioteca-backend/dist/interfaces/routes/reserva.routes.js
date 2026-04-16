"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReservaRoutes = void 0;
const express_1 = require("express");
const reserva_validator_1 = require("../validators/reserva.validator");
const validation_middleware_1 = require("../middlewares/validation.middleware");
const createReservaRoutes = (reservaController) => {
    const router = (0, express_1.Router)();
    router.post('/', reserva_validator_1.createReservaValidator, validation_middleware_1.validateRequest, reservaController.create);
    router.get('/', reservaController.findAll);
    router.get('/usuario/:usuarioId', reservaController.findByUsuario);
    router.put('/:id/cancelar', reserva_validator_1.idReservaValidator, validation_middleware_1.validateRequest, reservaController.cancelar);
    router.put('/:id/devolver', reserva_validator_1.idReservaValidator, validation_middleware_1.validateRequest, reservaController.devolver);
    return router;
};
exports.createReservaRoutes = createReservaRoutes;
