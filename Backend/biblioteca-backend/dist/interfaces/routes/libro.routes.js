"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLibroRoutes = void 0;
const express_1 = require("express");
const libro_validator_1 = require("../validators/libro.validator");
const validation_middleware_1 = require("../middlewares/validation.middleware");
const createLibroRoutes = (libroController) => {
    const router = (0, express_1.Router)();
    router.post('/', libro_validator_1.createLibroValidator, validation_middleware_1.validateRequest, libroController.create);
    router.get('/', libroController.findAll);
    router.get('/disponibles', libroController.findDisponibles);
    router.get('/:id', libro_validator_1.idLibroValidator, validation_middleware_1.validateRequest, libroController.findById);
    router.put('/:id', libro_validator_1.updateLibroValidator, validation_middleware_1.validateRequest, libroController.update);
    router.delete('/:id', libro_validator_1.idLibroValidator, validation_middleware_1.validateRequest, libroController.delete);
    return router;
};
exports.createLibroRoutes = createLibroRoutes;
