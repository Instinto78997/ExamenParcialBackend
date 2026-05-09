"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroRepositoryImpl = void 0;
const Libro_entity_1 = require("../../domain/entities/Libro.entity");
const models_1 = require("../database/models");
const sequelize_1 = require("sequelize");
class LibroRepositoryImpl {
    async create(libro, autoresIds) {
        const created = await models_1.LibroModel.create({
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
            await created.setAutores(autoresIds);
        }
        return await this.findById(created.id);
    }
    async findAll() {
        const libros = await models_1.LibroModel.findAll({
            include: [
                { model: models_1.AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        return libros.map(l => new Libro_entity_1.LibroEntity(l.id, l.titulo, l.isbn, l.ano_publicacion, l.editorial, l.portada_url, l.ejemplares_total, l.ejemplares_disponibles, l.categoria_id, l.created_at, l.updated_at));
    }
    async findById(id) {
        const libro = await models_1.LibroModel.findByPk(id, {
            include: [
                { model: models_1.AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        if (!libro)
            return null;
        return new Libro_entity_1.LibroEntity(libro.id, libro.titulo, libro.isbn, libro.ano_publicacion, libro.editorial, libro.portada_url, libro.ejemplares_total, libro.ejemplares_disponibles, libro.categoria_id, libro.created_at, libro.updated_at);
    }
    async update(id, data, autoresIds) {
        const libro = await models_1.LibroModel.findByPk(id);
        if (!libro)
            throw new Error('Libro no encontrado');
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
            await libro.setAutores(autoresIds);
        }
        return await this.findById(id);
    }
    async delete(id) {
        const libro = await models_1.LibroModel.findByPk(id);
        if (!libro)
            throw new Error('Libro no encontrado');
        await libro.destroy();
    }
    async findDisponibles() {
        const libros = await models_1.LibroModel.findAll({
            where: {
                ejemplares_disponibles: { [sequelize_1.Op.gt]: 0 }
            },
            include: [
                { model: models_1.AutorModel, as: 'autores', through: { attributes: [] } }
            ]
        });
        return libros.map(l => new Libro_entity_1.LibroEntity(l.id, l.titulo, l.isbn, l.ano_publicacion, l.editorial, l.portada_url, l.ejemplares_total, l.ejemplares_disponibles, l.categoria_id, l.created_at, l.updated_at));
    }
    async updateDisponibilidad(id, cantidad) {
        const libro = await models_1.LibroModel.findByPk(id);
        if (libro) {
            const nuevaDisponibilidad = libro.ejemplares_disponibles + cantidad;
            await libro.update({ ejemplares_disponibles: nuevaDisponibilidad });
        }
    }
}
exports.LibroRepositoryImpl = LibroRepositoryImpl;
