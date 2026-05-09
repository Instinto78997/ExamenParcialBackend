"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroMapper = void 0;
const Libro_entity_1 = require("../../domain/entities/Libro.entity");
class LibroMapper {
    static toDTO(entity) {
        return {
            id: entity.id,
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
    static toEntity(dto) {
        return new Libro_entity_1.LibroEntity(dto.id, dto.titulo, dto.isbn, dto.anoPublicacion, dto.editorial, dto.portadaUrl ?? null, dto.ejemplaresTotal, dto.ejemplaresDisponibles, dto.categoriaId, dto.createdAt, dto.updatedAt);
    }
}
exports.LibroMapper = LibroMapper;
