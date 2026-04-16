"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaEntity = void 0;
class CategoriaEntity {
    constructor(id, nombre, descripcion, createdAt, updatedAt) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(nombre, descripcion) {
        return new CategoriaEntity(null, nombre, descripcion || null);
    }
    update(nombre, descripcion) {
        if (nombre)
            this.nombre = nombre;
        if (descripcion !== undefined)
            this.descripcion = descripcion;
    }
}
exports.CategoriaEntity = CategoriaEntity;
