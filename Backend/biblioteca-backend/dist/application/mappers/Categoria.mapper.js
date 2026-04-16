"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaMapper = void 0;
const Categoria_entity_1 = require("../../domain/entities/Categoria.entity");
class CategoriaMapper {
    static toDTO(entity) {
        return {
            id: entity.id,
            nombre: entity.nombre,
            descripcion: entity.descripcion,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }
    static toEntity(dto) {
        return new Categoria_entity_1.CategoriaEntity(dto.id, dto.nombre, dto.descripcion, dto.createdAt, dto.updatedAt);
    }
}
exports.CategoriaMapper = CategoriaMapper;
