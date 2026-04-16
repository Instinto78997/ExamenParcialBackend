import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize.config';

interface AutorAttributes {
    id: number;
    nombre: string;
    apellido: string;
    nacionalidad: string | null;
    created_at?: Date;
    updated_at?: Date;
}

interface AutorCreationAttributes extends Optional<AutorAttributes, 'id'> {}

export class AutorModel extends Model<AutorAttributes, AutorCreationAttributes> {
    public id!: number;
    public nombre!: string;
    public apellido!: string;
    public nacionalidad!: string | null;
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

AutorModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    apellido: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    nacionalidad: {
        type: DataTypes.STRING(50),
        allowNull: true
    }
}, {
    sequelize,
    tableName: 'autores',
    timestamps: true,
    underscored: true
});