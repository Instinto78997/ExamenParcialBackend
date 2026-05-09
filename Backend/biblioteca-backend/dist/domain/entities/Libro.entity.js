"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroEntity = void 0;
class LibroEntity {
    constructor(id, titulo, isbn, anoPublicacion, editorial, portadaUrl, ejemplaresTotal, ejemplaresDisponibles, categoriaId, createdAt, updatedAt) {
        this.id = id;
        this.titulo = titulo;
        this.isbn = isbn;
        this.anoPublicacion = anoPublicacion;
        this.editorial = editorial;
        this.portadaUrl = portadaUrl;
        this.ejemplaresTotal = ejemplaresTotal;
        this.ejemplaresDisponibles = ejemplaresDisponibles;
        this.categoriaId = categoriaId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(data) {
        return new LibroEntity(null, data.titulo, data.isbn, data.anoPublicacion, data.editorial, data.portadaUrl || null, data.ejemplaresTotal || 1, data.ejemplaresDisponibles || 1, data.categoriaId || null);
    }
    estaDisponible() {
        return this.ejemplaresDisponibles > 0;
    }
    prestar() {
        if (!this.estaDisponible()) {
            throw new Error('No hay ejemplares disponibles');
        }
        this.ejemplaresDisponibles--;
    }
    devolver() {
        if (this.ejemplaresDisponibles >= this.ejemplaresTotal) {
            throw new Error('Error en la devolución');
        }
        this.ejemplaresDisponibles++;
    }
}
exports.LibroEntity = LibroEntity;
