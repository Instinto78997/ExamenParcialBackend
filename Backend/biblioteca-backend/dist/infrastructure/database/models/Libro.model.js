"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroModel = void 0;
const sequelize_1 = require("sequelize");
const sequelize_config_1 = require("../config/sequelize.config");
class LibroModel extends sequelize_1.Model {
}
exports.LibroModel = LibroModel;
LibroModel.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    titulo: {
        type: sequelize_1.DataTypes.STRING(200),
        allowNull: false
    },
    isbn: {
        type: sequelize_1.DataTypes.STRING(20),
        unique: true
    },
    ano_publicacion: {
        type: sequelize_1.DataTypes.INTEGER
    },
    editorial: {
        type: sequelize_1.DataTypes.STRING(100)
    },
    portada_url: {
        type: sequelize_1.DataTypes.STRING(500),
        allowNull: true
    },
    ejemplares_total: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 1
    },
    ejemplares_disponibles: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 1
    },
    categoria_id: {
        type: sequelize_1.DataTypes.INTEGER,
        references: {
            model: 'categorias',
            key: 'id'
        }
    }
}, {
    sequelize: sequelize_config_1.sequelize,
    tableName: 'libros',
    timestamps: true,
    underscored: true
});
