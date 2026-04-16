import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize.config';

interface CategoriaAttributes {
    id: number;
    nombre: string;
    descripcion: string | null;
    created_at?: Date;
    updated_at?: Date;
}

interface CategoriaCreationAttributes extends Optional<CategoriaAttributes, 'id'> {}

export class CategoriaModel extends Model<CategoriaAttributes, CategoriaCreationAttributes> {
    public id!: number;
    public nombre!: string;
    public descripcion!: string | null;
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

CategoriaModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    sequelize,
    tableName: 'categorias',
    timestamps: true,
    underscored: true
});