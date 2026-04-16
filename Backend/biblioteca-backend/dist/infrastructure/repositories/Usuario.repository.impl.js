"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRepositoryImpl = void 0;
const Usuario_entity_1 = require("../../domain/entities/Usuario.entity");
const Usuario_model_1 = require("../database/models/Usuario.model");
class UsuarioRepositoryImpl {
    async create(usuario) {
        const created = await Usuario_model_1.UsuarioModel.create({
            nombre: usuario.nombre,
            email: usuario.email,
            telefono: usuario.telefono,
            direccion: usuario.direccion
        });
        return new Usuario_entity_1.UsuarioEntity(created.id, created.nombre, created.email, created.telefono, created.direccion, created.fecha_registro, created.created_at, created.updated_at);
    }
    async findAll() {
        const usuarios = await Usuario_model_1.UsuarioModel.findAll();
        return usuarios.map(u => new Usuario_entity_1.UsuarioEntity(u.id, u.nombre, u.email, u.telefono, u.direccion, u.fecha_registro, u.created_at, u.updated_at));
    }
    async findById(id) {
        const usuario = await Usuario_model_1.UsuarioModel.findByPk(id);
        if (!usuario)
            return null;
        return new Usuario_entity_1.UsuarioEntity(usuario.id, usuario.nombre, usuario.email, usuario.telefono, usuario.direccion, usuario.fecha_registro, usuario.created_at, usuario.updated_at);
    }
    async findByEmail(email) {
        const usuario = await Usuario_model_1.UsuarioModel.findOne({ where: { email } });
        if (!usuario)
            return null;
        return new Usuario_entity_1.UsuarioEntity(usuario.id, usuario.nombre, usuario.email, usuario.telefono, usuario.direccion, usuario.fecha_registro, usuario.created_at, usuario.updated_at);
    }
}
exports.UsuarioRepositoryImpl = UsuarioRepositoryImpl;
