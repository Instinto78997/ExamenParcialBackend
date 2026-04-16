import { LibroDTO, CreateLibroDTO, UpdateLibroDTO } from '../dtos/Libro.dto';

export interface ILibroService {
    create(data: CreateLibroDTO): Promise<LibroDTO>;
    findAll(): Promise<LibroDTO[]>;
    findById(id: number): Promise<LibroDTO | null>;
    update(id: number, data: UpdateLibroDTO): Promise<LibroDTO>;
    delete(id: number): Promise<void>;
    findDisponibles(): Promise<LibroDTO[]>;
}