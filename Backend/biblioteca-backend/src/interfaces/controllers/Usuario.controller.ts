import { Request, Response } from 'express';
import { IUsuarioRepository } from '../../domain/repositories/IUsuario.repository';
import { UsuarioEntity } from '../../domain/entities/Usuario.entity';

export class UsuarioController {
    constructor(private usuarioRepository: IUsuarioRepository) {}

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const { nombre, email, telefono, direccion } = req.body;
            const usuario = UsuarioEntity.create(nombre, email, telefono, direccion);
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
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };

    findAll = async (req: Request, res: Response): Promise<void> => {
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
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    findById = async (req: Request, res: Response): Promise<void> => {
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
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };
}