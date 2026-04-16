import { ICategoriaService } from './ICategoria.service';
import { ICategoriaRepository } from '../../domain/repositories/ICategoria.repository';
import { CategoriaEntity } from '../../domain/entities/Categoria.entity';
import { CategoriaDTO, CreateCategoriaDTO, UpdateCategoriaDTO } from '../dtos/Categoria.dto';

export class CategoriaService implements ICategoriaService {
    constructor(private categoriaRepository: ICategoriaRepository) {}

    async create(data: CreateCategoriaDTO): Promise<CategoriaDTO> {
        const categoria = CategoriaEntity.create(data.nombre, data.descripcion);
        const saved = await this.categoriaRepository.create(categoria);
        return this.toDTO(saved);
    }

    async findAll(): Promise<CategoriaDTO[]> {
        const categorias = await this.categoriaRepository.findAll();
        return categorias.map(c => this.toDTO(c));
    }

    async findById(id: number): Promise<CategoriaDTO | null> {
        const categoria = await this.categoriaRepository.findById(id);
        if (!categoria) return null;
        return this.toDTO(categoria);
    }

    async update(id: number, data: UpdateCategoriaDTO): Promise<CategoriaDTO> {
        const updated = await this.categoriaRepository.update(id, {
            nombre: data.nombre,
            descripcion: data.descripcion
        });
        return this.toDTO(updated);
    }

    async delete(id: number): Promise<void> {
        await this.categoriaRepository.delete(id);
    }

    private toDTO(entity: CategoriaEntity): CategoriaDTO {
        return {
            id: entity.id!,
            nombre: entity.nombre,
            descripcion: entity.descripcion,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }
}