"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUsuarioRoutes = void 0;
const express_1 = require("express");
const createUsuarioRoutes = (usuarioController) => {
    const router = (0, express_1.Router)();
    router.post('/', usuarioController.create);
    router.get('/', usuarioController.findAll);
    router.get('/:id', usuarioController.findById);
    return router;
};
exports.createUsuarioRoutes = createUsuarioRoutes;
