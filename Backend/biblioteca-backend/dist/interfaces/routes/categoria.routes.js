"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategoriaRoutes = void 0;
const express_1 = require("express");
const categoria_validator_1 = require("../validators/categoria.validator");
const validation_middleware_1 = require("../middlewares/validation.middleware");
const createCategoriaRoutes = (categoriaController) => {
    const router = (0, express_1.Router)();
    router.post('/', categoria_validator_1.createCategoriaValidator, validation_middleware_1.validateRequest, categoriaController.create);
    router.get('/', categoriaController.findAll);
    router.get('/:id', categoria_validator_1.idCategoriaValidator, validation_middleware_1.validateRequest, categoriaController.findById);
    router.put('/:id', categoria_validator_1.updateCategoriaValidator, validation_middleware_1.validateRequest, categoriaController.update);
    router.delete('/:id', categoria_validator_1.idCategoriaValidator, validation_middleware_1.validateRequest, categoriaController.delete);
    return router;
};
exports.createCategoriaRoutes = createCategoriaRoutes;
