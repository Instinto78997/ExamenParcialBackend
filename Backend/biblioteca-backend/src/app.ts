import express from 'express';
import { corsMiddleware } from './interfaces/middlewares/cors.middleware';
import { errorHandler } from './interfaces/middlewares/error.middleware';
import { registerRoutes } from './index';

export const app = express();

app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

registerRoutes(app);

app.get('/', (req, res) => {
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

app.use(errorHandler);
