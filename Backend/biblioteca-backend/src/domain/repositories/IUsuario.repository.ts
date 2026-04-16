import { UsuarioEntity } from '../entities/Usuario.entity';

export interface IUsuarioRepository {
    create(usuario: UsuarioEntity): Promise<UsuarioEntity>;
    findAll(): Promise<UsuarioEntity[]>;
    findById(id: number): Promise<UsuarioEntity | null>;
    findByEmail(email: string): Promise<UsuarioEntity | null>;
}