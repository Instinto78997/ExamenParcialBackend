"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_middleware_1 = require("./interfaces/middlewares/cors.middleware");
const error_middleware_1 = require("./interfaces/middlewares/error.middleware");
const index_1 = require("./index");
exports.app = (0, express_1.default)();
exports.app.use(cors_middleware_1.corsMiddleware);
exports.app.use(express_1.default.json({ limit: '10mb' }));
exports.app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
(0, index_1.registerRoutes)(exports.app);
exports.app.get('/', (req, res) => {
    res.json({
        name: 'BiblioApp API',
        version: '1.0.0',
        endpoints: {
            categorias: '/api/categorias',
            libros: '/api/libros',
            reservas: '/api/reservas',
            usuarios: '/api/usuarios'
        }
    });
});
exports.app.use(error_middleware_1.errorHandler);
