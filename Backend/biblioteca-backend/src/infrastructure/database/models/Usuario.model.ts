import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize.config';

interface UsuarioAttributes {
    id: number;
    nombre: string;
    email: string;
    telefono: string | null;
    direccion: string | null;
    fecha_registro: Date;
    created_at?: Date;
    updated_at?: Date;
}

interface UsuarioCreationAttributes extends Optional<UsuarioAttributes, 'id' | 'fecha_registro'> {}

export class UsuarioModel extends Model<UsuarioAttributes, UsuarioCreationAttributes> {
    public id!: number;
    public nombre!: string;
    public email!: string;
    public telefono!: string | null;
    public direccion!: string | null;
    public fecha_registro!: Date;
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

UsuarioModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    telefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    direccion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    fecha_registro: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    }
}, {
    sequelize,
    tableName: 'usuarios',
    timestamps: true,
    underscored: true
});
