import { CreateReservaDTO, ReservaDTO } from '../dtos/Reserva.dto';

export interface IReservaService {
    create(data: CreateReservaDTO): Promise<ReservaDTO>;
    findAll(): Promise<ReservaDTO[]>;
    findById(id: number): Promise<ReservaDTO | null>;
    cancelar(id: number): Promise<ReservaDTO>;
    devolver(id: number): Promise<ReservaDTO>;
    findByUsuario(usuarioId: number): Promise<ReservaDTO[]>;
}
