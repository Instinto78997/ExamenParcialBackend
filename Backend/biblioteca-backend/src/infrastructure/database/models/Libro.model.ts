import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize.config';
interface LibroAttributes {
    id: number;
    titulo: string;
    isbn: string;
    ano_publicacion: number;
    editorial: string;
    portada_url: string | null;
    ejemplares_total: number;
    ejemplares_disponibles: number;
    categoria_id: number | null;
    created_at?: Date;
    updated_at?: Date;
}

interface LibroCreationAttributes extends Optional<LibroAttributes, 'id'> {}

export class LibroModel extends Model<LibroAttributes, LibroCreationAttributes> {
    public id!: number;
    public titulo!: string;
    public isbn!: string;
    public ano_publicacion!: number;
    public editorial!: string;
    public portada_url!: string | null;
    public ejemplares_total!: number;
    public ejemplares_disponibles!: number;
    public categoria_id!: number | null;
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

LibroModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    titulo: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    isbn: {
        type: DataTypes.STRING(20),
        unique: true
    },
    ano_publicacion: {
        type: DataTypes.INTEGER
    },
    editorial: {
        type: DataTypes.STRING(100)
    },
    portada_url: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    ejemplares_total: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    ejemplares_disponibles: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    categoria_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'categorias',
            key: 'id'
        }
    }
}, {
    sequelize,
    tableName: 'libros',
    timestamps: true,
    underscored: true
});
