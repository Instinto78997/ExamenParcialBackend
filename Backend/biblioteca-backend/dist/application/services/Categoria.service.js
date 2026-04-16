"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaService = void 0;
const Categoria_entity_1 = require("../../domain/entities/Categoria.entity");
class CategoriaService {
    constructor(categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }
    async create(data) {
        const categoria = Categoria_entity_1.CategoriaEntity.create(data.nombre, data.descripcion);
        const saved = await this.categoriaRepository.create(categoria);
        return this.toDTO(saved);
    }
    async findAll() {
        const categorias = await this.categoriaRepository.findAll();
        return categorias.map(c => this.toDTO(c));
    }
    async findById(id) {
        const categoria = await this.categoriaRepository.findById(id);
        if (!categoria)
            return null;
        return this.toDTO(categoria);
    }
    async update(id, data) {
        const updated = await this.categoriaRepository.update(id, {
            nombre: data.nombre,
            descripcion: data.descripcion
        });
        return this.toDTO(updated);
    }
    async delete(id) {
        await this.categoriaRepository.delete(id);
    }
    toDTO(entity) {
        return {
            id: entity.id,
            nombre: entity.nombre,
            descripcion: entity.descripcion,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }
}
exports.CategoriaService = CategoriaService;
