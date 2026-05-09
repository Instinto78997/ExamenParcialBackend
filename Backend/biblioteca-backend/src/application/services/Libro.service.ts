import { ILibroService } from './ILibro.service';
import { ILibroRepository } from '../../domain/repositories/ILibro.repository';
import { LibroEntity } from '../../domain/entities/Libro.entity';
import { LibroDTO, CreateLibroDTO, UpdateLibroDTO } from '../dtos/Libro.dto';

export class LibroService implements ILibroService {
    constructor(private libroRepository: ILibroRepository) {}

    async create(data: CreateLibroDTO): Promise<LibroDTO> {
        const libro = LibroEntity.create({
            titulo: data.titulo,
            isbn: data.isbn,
            anoPublicacion: data.anoPublicacion,
            editorial: data.editorial,
            portadaUrl: data.portadaUrl,
            ejemplaresTotal: data.ejemplaresTotal || 1,
            categoriaId: data.categoriaId
        });
        
        const saved = await this.libroRepository.create(libro, data.autoresIds);
        return this.toDTO(saved);
    }

    async findAll(): Promise<LibroDTO[]> {
        const libros = await this.libroRepository.findAll();
        return libros.map(l => this.toDTO(l));
    }

    async findById(id: number): Promise<LibroDTO | null> {
        const libro = await this.libroRepository.findById(id);
        if (!libro) return null;
        return this.toDTO(libro);
    }

    async update(id: number, data: UpdateLibroDTO): Promise<LibroDTO> {
        const updated = await this.libroRepository.update(id, {
            titulo: data.titulo,
            isbn: data.isbn,
            anoPublicacion: data.anoPublicacion,
            editorial: data.editorial,
            portadaUrl: data.portadaUrl,
            ejemplaresTotal: data.ejemplaresTotal,
            categoriaId: data.categoriaId
        }, data.autoresIds);
        
        return this.toDTO(updated);
    }

    async delete(id: number): Promise<void> {
        await this.libroRepository.delete(id);
    }

    async findDisponibles(): Promise<LibroDTO[]> {
        const libros = await this.libroRepository.findDisponibles();
        return libros.map(l => this.toDTO(l));
    }

    private toDTO(entity: LibroEntity): LibroDTO {
        return {
            id: entity.id!,
            titulo: entity.titulo,
            isbn: entity.isbn,
            anoPublicacion: entity.anoPublicacion,
            editorial: entity.editorial,
            portadaUrl: entity.portadaUrl,
            ejemplaresTotal: entity.ejemplaresTotal,
            ejemplaresDisponibles: entity.ejemplaresDisponibles,
            categoriaId: entity.categoriaId,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }
}
