import { ICategoriaRepository } from '../../domain/repositories/ICategoria.repository';
import { CategoriaEntity } from '../../domain/entities/Categoria.entity';
import { CategoriaModel } from '../database/models/Categoria.model';

export class CategoriaRepositoryImpl implements ICategoriaRepository {
    async create(categoria: CategoriaEntity): Promise<CategoriaEntity> {
        const created = await CategoriaModel.create({
            nombre: categoria.nombre,
            descripcion: categoria.descripcion
        });
        return new CategoriaEntity(
            created.id,
            created.nombre,
            created.descripcion,
            created.created_at,
            created.updated_at
        );
    }

    async findAll(): Promise<CategoriaEntity[]> {
        const categorias = await CategoriaModel.findAll();
        return categorias.map(c => new CategoriaEntity(
            c.id, c.nombre, c.descripcion, c.created_at, c.updated_at
        ));
    }

    async findById(id: number): Promise<CategoriaEntity | null> {
        const categoria = await CategoriaModel.findByPk(id);
        if (!categoria) return null;
        return new CategoriaEntity(
            categoria.id,
            categoria.nombre,
            categoria.descripcion,
            categoria.created_at,
            categoria.updated_at
        );
    }

    async update(id: number, data: Partial<CategoriaEntity>): Promise<CategoriaEntity> {
        const categoria = await CategoriaModel.findByPk(id);
        if (!categoria) throw new Error('Categoría no encontrada');
        
        await categoria.update({
            nombre: data.nombre,
            descripcion: data.descripcion
        });
        
        await categoria.reload();
        return new CategoriaEntity(
            categoria.id,
            categoria.nombre,
            categoria.descripcion,
            categoria.created_at,
            categoria.updated_at
        );
    }

    async delete(id: number): Promise<void> {
        const categoria = await CategoriaModel.findByPk(id);
        if (!categoria) throw new Error('Categoría no encontrada');
        await categoria.destroy();
    }
}