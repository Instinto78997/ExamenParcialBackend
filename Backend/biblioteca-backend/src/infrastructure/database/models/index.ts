import { Sequelize } from 'sequelize';
import { sequelize } from '../config/sequelize.config';

// Importar modelos
import { CategoriaModel } from './Categoria.model';
import { AutorModel } from './Autor.model';
import { LibroModel } from './Libro.model';
import { UsuarioModel } from './Usuario.model';
import { ReservaModel } from './Reserva.model';

// Establecer relaciones
// Categoria - Libro (1:N)
CategoriaModel.hasMany(LibroModel, { foreignKey: 'categoria_id', as: 'libros' });
LibroModel.belongsTo(CategoriaModel, { foreignKey: 'categoria_id', as: 'categoria' });

// Libro - Autor (N:M)
LibroModel.belongsToMany(AutorModel, {
    through: 'libro_autores',
    foreignKey: 'libro_id',
    otherKey: 'autor_id',
    as: 'autores'
});
AutorModel.belongsToMany(LibroModel, {
    through: 'libro_autores',
    foreignKey: 'autor_id',
    otherKey: 'libro_id',
    as: 'libros'
});

// Usuario - Reserva (1:N)
UsuarioModel.hasMany(ReservaModel, { foreignKey: 'usuario_id', as: 'reservas' });
ReservaModel.belongsTo(UsuarioModel, { foreignKey: 'usuario_id', as: 'usuario' });

// Libro - Reserva (1:N)
LibroModel.hasMany(ReservaModel, { foreignKey: 'libro_id', as: 'reservas' });
ReservaModel.belongsTo(LibroModel, { foreignKey: 'libro_id', as: 'libro' });

export {
    sequelize,
    CategoriaModel,
    AutorModel,
    LibroModel,
    UsuarioModel,
    ReservaModel
};