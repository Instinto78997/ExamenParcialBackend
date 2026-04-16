import { LibroEntity } from '../entities/Libro.entity';

export interface ILibroRepository {
    create(libro: LibroEntity, autoresIds?: number[]): Promise<LibroEntity>;
    findAll(): Promise<LibroEntity[]>;
    findById(id: number): Promise<LibroEntity | null>;
    update(id: number, data: Partial<LibroEntity>, autoresIds?: number[]): Promise<LibroEntity>;
    delete(id: number): Promise<void>;
    findDisponibles(): Promise<LibroEntity[]>;
    updateDisponibilidad(id: number, cantidad: number): Promise<void>;
}