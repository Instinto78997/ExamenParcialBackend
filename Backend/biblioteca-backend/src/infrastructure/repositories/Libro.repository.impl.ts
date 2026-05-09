import { ILibroRepository } from '../../domain/repositories/ILibro.repository';
import { LibroEntity } from '../../domain/entities/Libro.entity';
import { LibroModel, AutorModel } from '../database/models';
import { Op } from 'sequelize';

export class LibroRepositoryImpl implements ILibroRepository {
    async create(libro: LibroEntity, autoresIds?: number[]): Promise<LibroEntity> {
        const created = await LibroModel.create({
            titulo: libro.titulo,
            isbn: libro.isbn,
            ano_publicacion: libro.anoPublicacion,
            editorial: libro.editorial,
            portada_url: libro.portadaUrl,
            ejemplares_total: libro.ejemplaresTotal,
            ejemplares_disponibles: libro.ejemplaresDisponibles,
            categoria_id: libro.categoriaId
        });

        if (autoresIds && autoresIds.length > 0) {
            await (created as any).setAutores(autoresIds);
        }

        return await this.findById(created.id) as LibroEntity;
    }

    async findAll(): Promise<LibroEntity[]> {
        const libros = await LibroModel.findAll({
            include: [
                { model: AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        return libros.map(l => new LibroEntity(
            l.id, l.titulo, l.isbn, l.ano_publicacion, l.editorial,
            l.portada_url,
            l.ejemplares_total, l.ejemplares_disponibles, l.categoria_id,
            l.created_at, l.updated_at
        ));
    }

    async findById(id: number): Promise<LibroEntity | null> {
        const libro = await LibroModel.findByPk(id, {
            include: [
                { model: AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        if (!libro) return null;
        return new LibroEntity(
            libro.id, libro.titulo, libro.isbn, libro.ano_publicacion, libro.editorial,
            libro.portada_url,
            libro.ejemplares_total, libro.ejemplares_disponibles, libro.categoria_id,
            libro.created_at, libro.updated_at
        );
    }

    async update(id: number, data: Partial<LibroEntity>, autoresIds?: number[]): Promise<LibroEntity> {
        const libro = await LibroModel.findByPk(id);
        if (!libro) throw new Error('Libro no encontrado');
        
        await libro.update({
            titulo: data.titulo,
            isbn: data.isbn,
            ano_publicacion: data.anoPublicacion,
            editorial: data.editorial,
            portada_url: data.portadaUrl,
            ejemplares_total: data.ejemplaresTotal,
            ejemplares_disponibles: data.ejemplaresDisponibles,
            categoria_id: data.categoriaId
        });

        if (autoresIds && autoresIds.length > 0) {
            await (libro as any).setAutores(autoresIds);
        }

        return await this.findById(id) as LibroEntity;
    }

    async delete(id: number): Promise<void> {
        const libro = await LibroModel.findByPk(id);
        if (!libro) throw new Error('Libro no encontrado');
        await libro.destroy();
    }

    async findDisponibles(): Promise<LibroEntity[]> {
        const libros = await LibroModel.findAll({
            where: {
                ejemplares_disponibles: { [Op.gt]: 0 }
            },
            include: [
                { model: AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        return libros.map(l => new LibroEntity(
            l.id, l.titulo, l.isbn, l.ano_publicacion, l.editorial,
            l.portada_url,
            l.ejemplares_total, l.ejemplares_disponibles, l.categoria_id,
            l.created_at, l.updated_at
        ));
    }

    async updateDisponibilidad(id: number, cantidad: number): Promise<void> {
        const libro = await LibroModel.findByPk(id);
        if (libro) {
            const nuevaDisponibilidad = libro.ejemplares_disponibles + cantidad;
            await libro.update({ ejemplares_disponibles: nuevaDisponibilidad });
        }
    }
}
