import { CategoriaEntity } from '../entities/Categoria.entity';

export interface ICategoriaRepository {
    create(categoria: CategoriaEntity): Promise<CategoriaEntity>;
    findAll(): Promise<CategoriaEntity[]>;
    findById(id: number): Promise<CategoriaEntity | null>;
    update(id: number, data: Partial<CategoriaEntity>): Promise<CategoriaEntity>;
    delete(id: number): Promise<void>;
}