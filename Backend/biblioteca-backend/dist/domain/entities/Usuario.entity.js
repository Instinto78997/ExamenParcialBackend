"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioEntity = void 0;
class UsuarioEntity {
    constructor(id, nombre, email, telefono, direccion, fechaRegistro, createdAt, updatedAt) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.direccion = direccion;
        this.fechaRegistro = fechaRegistro;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(nombre, email, telefono, direccion) {
        return new UsuarioEntity(null, nombre, email, telefono || null, direccion || null, new Date());
    }
    update(nombre, email, telefono, direccion) {
        if (nombre)
            this.nombre = nombre;
        if (email)
            this.email = email;
        if (telefono !== undefined)
            this.telefono = telefono;
        if (direccion !== undefined)
            this.direccion = direccion;
    }
}
exports.UsuarioEntity = UsuarioEntity;
