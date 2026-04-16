import { CategoriaDTO, CreateCategoriaDTO, UpdateCategoriaDTO } from '../dtos/Categoria.dto';

export interface ICategoriaService {
    create(data: CreateCategoriaDTO): Promise<CategoriaDTO>;
    findAll(): Promise<CategoriaDTO[]>;
    findById(id: number): Promise<CategoriaDTO | null>;
    update(id: number, data: UpdateCategoriaDTO): Promise<CategoriaDTO>;
    delete(id: number): Promise<void>;
}