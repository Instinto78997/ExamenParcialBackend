"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaRepositoryImpl = void 0;
const Categoria_entity_1 = require("../../domain/entities/Categoria.entity");
const Categoria_model_1 = require("../database/models/Categoria.model");
class CategoriaRepositoryImpl {
    async create(categoria) {
        const created = await Categoria_model_1.CategoriaModel.create({
            nombre: categoria.nombre,
            descripcion: categoria.descripcion
        });
        return new Categoria_entity_1.CategoriaEntity(created.id, created.nombre, created.descripcion, created.created_at, created.updated_at);
    }
    async findAll() {
        const categorias = await Categoria_model_1.CategoriaModel.findAll();
        return categorias.map(c => new Categoria_entity_1.CategoriaEntity(c.id, c.nombre, c.descripcion, c.created_at, c.updated_at));
    }
    async findById(id) {
        const categoria = await Categoria_model_1.CategoriaModel.findByPk(id);
        if (!categoria)
            return null;
        return new Categoria_entity_1.CategoriaEntity(categoria.id, categoria.nombre, categoria.descripcion, categoria.created_at, categoria.updated_at);
    }
    async update(id, data) {
        const categoria = await Categoria_model_1.CategoriaModel.findByPk(id);
        if (!categoria)
            throw new Error('Categoría no encontrada');
        await categoria.update({
            nombre: data.nombre,
            descripcion: data.descripcion
        });
        await categoria.reload();
        return new Categoria_entity_1.CategoriaEntity(categoria.id, categoria.nombre, categoria.descripcion, categoria.created_at, categoria.updated_at);
    }
    async delete(id) {
        const categoria = await Categoria_model_1.CategoriaModel.findByPk(id);
        if (!categoria)
            throw new Error('Categoría no encontrada');
        await categoria.destroy();
    }
}
exports.CategoriaRepositoryImpl = CategoriaRepositoryImpl;
