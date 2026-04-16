import { CategoriaEntity } from '../../domain/entities/Categoria.entity';
import { CategoriaDTO } from '../dtos/Categoria.dto';

export class CategoriaMapper {
    static toDTO(entity: CategoriaEntity): CategoriaDTO {
        return {
            id: entity.id!,
            nombre: entity.nombre,
            descripcion: entity.descripcion,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }

    static toEntity(dto: CategoriaDTO): CategoriaEntity {
        return new CategoriaEntity(
            dto.id,
            dto.nombre,
            dto.descripcion,
            dto.createdAt,
            dto.updatedAt
        );
    }
}