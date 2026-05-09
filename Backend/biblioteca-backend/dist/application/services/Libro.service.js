"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroService = void 0;
const Libro_entity_1 = require("../../domain/entities/Libro.entity");
class LibroService {
    constructor(libroRepository) {
        this.libroRepository = libroRepository;
    }
    async create(data) {
        const libro = Libro_entity_1.LibroEntity.create({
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
    async findAll() {
        const libros = await this.libroRepository.findAll();
        return libros.map(l => this.toDTO(l));
    }
    async findById(id) {
        const libro = await this.libroRepository.findById(id);
        if (!libro)
            return null;
        return this.toDTO(libro);
    }
    async update(id, data) {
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
    async delete(id) {
        await this.libroRepository.delete(id);
    }
    async findDisponibles() {
        const libros = await this.libroRepository.findDisponibles();
        return libros.map(l => this.toDTO(l));
    }
    toDTO(entity) {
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
}
exports.LibroService = LibroService;
