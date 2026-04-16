"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutorModel = void 0;
const sequelize_1 = require("sequelize");
const sequelize_config_1 = require("../config/sequelize.config");
class AutorModel extends sequelize_1.Model {
}
exports.AutorModel = AutorModel;
AutorModel.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: sequelize_1.DataTypes.STRING(100),
        allowNull: false
    },
    apellido: {
        type: sequelize_1.DataTypes.STRING(100),
        allowNull: false
    },
    nacionalidad: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true
    }
}, {
    sequelize: sequelize_config_1.sequelize,
    tableName: 'autores',
    timestamps: true,
    underscored: true
});
