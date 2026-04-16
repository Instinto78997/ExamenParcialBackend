"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaModel = void 0;
const sequelize_1 = require("sequelize");
const sequelize_config_1 = require("../config/sequelize.config");
class ReservaModel extends sequelize_1.Model {
}
exports.ReservaModel = ReservaModel;
ReservaModel.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    usuario_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        }
    },
    libro_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'libros',
            key: 'id'
        }
    },
    fecha_reserva: {
        type: sequelize_1.DataTypes.DATEONLY,
        defaultValue: sequelize_1.DataTypes.NOW
    },
    fecha_devolucion_esperada: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false
    },
    fecha_devolucion_real: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: true
    },
    estado: {
        type: sequelize_1.DataTypes.STRING(20),
        defaultValue: 'activa',
        validate: {
            isIn: [['activa', 'devuelta', 'cancelada']]
        }
    }
}, {
    sequelize: sequelize_config_1.sequelize,
    tableName: 'reservas',
    timestamps: true,
    underscored: true
});
