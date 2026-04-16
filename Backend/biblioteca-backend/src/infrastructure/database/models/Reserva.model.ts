import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize.config';

interface ReservaAttributes {
    id: number;
    usuario_id: number;
    libro_id: number;
    fecha_reserva: Date;
    fecha_devolucion_esperada: Date;
    fecha_devolucion_real: Date | null;
    estado: string;
    created_at?: Date;
    updated_at?: Date;
}

interface ReservaCreationAttributes extends Optional<ReservaAttributes, 'id'> {}

export class ReservaModel extends Model<ReservaAttributes, ReservaCreationAttributes> {
    public id!: number;
    public usuario_id!: number;
    public libro_id!: number;
    public fecha_reserva!: Date;
    public fecha_devolucion_esperada!: Date;
    public fecha_devolucion_real!: Date | null;
    public estado!: string;
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

ReservaModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        }
    },
    libro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'libros',
            key: 'id'
        }
    },
    fecha_reserva: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    fecha_devolucion_esperada: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    fecha_devolucion_real: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    estado: {
        type: DataTypes.STRING(20),
        defaultValue: 'activa',
        validate: {
            isIn: [['activa', 'devuelta', 'cancelada']]
        }
    }
}, {
    sequelize,
    tableName: 'reservas',
    timestamps: true,
    underscored: true
});
