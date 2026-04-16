"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaModel = exports.UsuarioModel = exports.LibroModel = exports.AutorModel = exports.CategoriaModel = exports.sequelize = void 0;
const sequelize_config_1 = require("../config/sequelize.config");
Object.defineProperty(exports, "sequelize", { enumerable: true, get: function () { return sequelize_config_1.sequelize; } });
// Importar modelos
const Categoria_model_1 = require("./Categoria.model");
Object.defineProperty(exports, "CategoriaModel", { enumerable: true, get: function () { return Categoria_model_1.CategoriaModel; } });
const Autor_model_1 = require("./Autor.model");
Object.defineProperty(exports, "AutorModel", { enumerable: true, get: function () { return Autor_model_1.AutorModel; } });
const Libro_model_1 = require("./Libro.model");
Object.defineProperty(exports, "LibroModel", { enumerable: true, get: function () { return Libro_model_1.LibroModel; } });
const Usuario_model_1 = require("./Usuario.model");
Object.defineProperty(exports, "UsuarioModel", { enumerable: true, get: function () { return Usuario_model_1.UsuarioModel; } });
const Reserva_model_1 = require("./Reserva.model");
Object.defineProperty(exports, "ReservaModel", { enumerable: true, get: function () { return Reserva_model_1.ReservaModel; } });
// Establecer relaciones
// Categoria - Libro (1:N)
Categoria_model_1.CategoriaModel.hasMany(Libro_model_1.LibroModel, { foreignKey: 'categoria_id', as: 'libros' });
Libro_model_1.LibroModel.belongsTo(Categoria_model_1.CategoriaModel, { foreignKey: 'categoria_id', as: 'categoria' });
// Libro - Autor (N:M)
Libro_model_1.LibroModel.belongsToMany(Autor_model_1.AutorModel, {
    through: 'libro_autores',
    foreignKey: 'libro_id',
    otherKey: 'autor_id',
    as: 'autores'
});
Autor_model_1.AutorModel.belongsToMany(Libro_model_1.LibroModel, {
    through: 'libro_autores',
    foreignKey: 'autor_id',
    otherKey: 'libro_id',
    as: 'libros'
});
// Usuario - Reserva (1:N)
Usuario_model_1.UsuarioModel.hasMany(Reserva_model_1.ReservaModel, { foreignKey: 'usuario_id', as: 'reservas' });
Reserva_model_1.ReservaModel.belongsTo(Usuario_model_1.UsuarioModel, { foreignKey: 'usuario_id', as: 'usuario' });
// Libro - Reserva (1:N)
Libro_model_1.LibroModel.hasMany(Reserva_model_1.ReservaModel, { foreignKey: 'libro_id', as: 'reservas' });
Reserva_model_1.ReservaModel.belongsTo(Libro_model_1.LibroModel, { foreignKey: 'libro_id', as: 'libro' });
