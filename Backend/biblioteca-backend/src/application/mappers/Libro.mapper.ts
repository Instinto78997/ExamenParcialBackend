import { LibroEntity } from '../../domain/entities/Libro.entity';
import { LibroDTO } from '../dtos/Libro.dto';

export class LibroMapper {
    static toDTO(entity: LibroEntity): LibroDTO {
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

    static toEntity(dto: LibroDTO): LibroEntity {
        return new LibroEntity(
            dto.id,
            dto.titulo,
            dto.isbn,
            dto.anoPublicacion,
            dto.editorial,
            dto.portadaUrl ?? null,
            dto.ejemplaresTotal,
            dto.ejemplaresDisponibles,
            dto.categoriaId,
            dto.createdAt,
            dto.updatedAt
        );
    }
}
