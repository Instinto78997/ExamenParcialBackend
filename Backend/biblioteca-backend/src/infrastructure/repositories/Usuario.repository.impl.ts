import { IUsuarioRepository } from '../../domain/repositories/IUsuario.repository';
import { UsuarioEntity } from '../../domain/entities/Usuario.entity';
import { UsuarioModel } from '../database/models/Usuario.model';

export class UsuarioRepositoryImpl implements IUsuarioRepository {
    async create(usuario: UsuarioEntity): Promise<UsuarioEntity> {
        const created = await UsuarioModel.create({
            nombre: usuario.nombre,
            email: usuario.email,
            telefono: usuario.telefono,
            direccion: usuario.direccion
        });
        
        return new UsuarioEntity(
            created.id,
            created.nombre,
            created.email,
            created.telefono,
            created.direccion,
            created.fecha_registro,
            created.created_at,
            created.updated_at
        );
    }

    async findAll(): Promise<UsuarioEntity[]> {
        const usuarios = await UsuarioModel.findAll();
        return usuarios.map(u => new UsuarioEntity(
            u.id,
            u.nombre,
            u.email,
            u.telefono,
            u.direccion,
            u.fecha_registro,
            u.created_at,
            u.updated_at
        ));
    }

    async findById(id: number): Promise<UsuarioEntity | null> {
        const usuario = await UsuarioModel.findByPk(id);
        if (!usuario) return null;
        
        return new UsuarioEntity(
            usuario.id,
            usuario.nombre,
            usuario.email,
            usuario.telefono,
            usuario.direccion,
            usuario.fecha_registro,
            usuario.created_at,
            usuario.updated_at
        );
    }

    async findByEmail(email: string): Promise<UsuarioEntity | null> {
        const usuario = await UsuarioModel.findOne({ where: { email } });
        if (!usuario) return null;
        
        return new UsuarioEntity(
            usuario.id,
            usuario.nombre,
            usuario.email,
            usuario.telefono,
            usuario.direccion,
            usuario.fecha_registro,
            usuario.created_at,
            usuario.updated_at
        );
    }
}