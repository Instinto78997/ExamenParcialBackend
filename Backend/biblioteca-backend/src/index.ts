import { CategoriaController } from './interfaces/controllers/Categoria.controller';
import { LibroController } from './interfaces/controllers/Libro.controller';
import { ReservaController } from './interfaces/controllers/Reserva.controller';
import { UsuarioController } from './interfaces/controllers/Usuario.controller';
import { createCategoriaRoutes } from './interfaces/routes/categoria.routes';
import { createLibroRoutes } from './interfaces/routes/libro.routes';
import { createReservaRoutes } from './interfaces/routes/reserva.routes';
import { createUsuarioRoutes } from './interfaces/routes/usuario.routes';
import { CategoriaService } from './application/services/Categoria.service';
import { LibroService } from './application/services/Libro.service';
import { ReservaService } from './application/services/Reserva.service';
import { CategoriaRepositoryImpl } from './infrastructure/repositories/Categoria.repository.impl';
import { LibroRepositoryImpl } from './infrastructure/repositories/Libro.repository.impl';
import { ReservaRepositoryImpl } from './infrastructure/repositories/Reserva.repository.impl';
import { UsuarioRepositoryImpl } from './infrastructure/repositories/Usuario.repository.impl';

export const registerRoutes = (app: { use: (...args: any[]) => void }) => {
    const categoriaRepository = new CategoriaRepositoryImpl();
    const libroRepository = new LibroRepositoryImpl();
    const reservaRepository = new ReservaRepositoryImpl();
    const usuarioRepository = new UsuarioRepositoryImpl();

    const categoriaService = new CategoriaService(categoriaRepository);
    const libroService = new LibroService(libroRepository);
    const reservaService = new ReservaService(
        reservaRepository,
        libroRepository,
        usuarioRepository
    );

    const categoriaController = new CategoriaController(categoriaService);
    const libroController = new LibroController(libroService);
    const reservaController = new ReservaController(reservaService);
    const usuarioController = new UsuarioController(usuarioRepository);

    app.use('/api/categorias', createCategoriaRoutes(categoriaController));
    app.use('/api/libros', createLibroRoutes(libroController));
    app.use('/api/reservas', createReservaRoutes(reservaController));
    app.use('/api/usuarios', createUsuarioRoutes(usuarioController));
};
