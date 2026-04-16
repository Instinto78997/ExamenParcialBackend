"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioController = void 0;
const Usuario_entity_1 = require("../../domain/entities/Usuario.entity");
class UsuarioController {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
        this.create = async (req, res) => {
            try {
                const { nombre, email, telefono, direccion } = req.body;
                const usuario = Usuario_entity_1.UsuarioEntity.create(nombre, email, telefono, direccion);
                const saved = await this.usuarioRepository.create(usuario);
                res.status(201).json({
                    success: true,
                    message: 'Usuario creado exitosamente',
                    data: {
                        id: saved.id,
                        nombre: saved.nombre,
                        email: saved.email,
                        telefono: saved.telefono,
                        direccion: saved.direccion
                    }
                });
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findAll = async (req, res) => {
            try {
                const usuarios = await this.usuarioRepository.findAll();
                res.json({
                    success: true,
                    data: usuarios.map(u => ({
                        id: u.id,
                        nombre: u.nombre,
                        email: u.email,
                        telefono: u.telefono,
                        direccion: u.direccion
                    }))
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findById = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const usuario = await this.usuarioRepository.findById(id);
                if (!usuario) {
                    res.status(404).json({
                        success: false,
                        message: 'Usuario no encontrado'
                    });
                    return;
                }
                res.json({
                    success: true,
                    data: {
                        id: usuario.id,
                        nombre: usuario.nombre,
                        email: usuario.email,
                        telefono: usuario.telefono,
                        direccion: usuario.direccion
                    }
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
    }
}
exports.UsuarioController = UsuarioController;
