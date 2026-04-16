import { ReservaEntity } from '../entities/Reserva.entity';

export interface IReservaRepository {
    create(reserva: ReservaEntity): Promise<ReservaEntity>;
    findAll(): Promise<ReservaEntity[]>;
    findById(id: number): Promise<ReservaEntity | null>;
    cancelar(id: number): Promise<ReservaEntity>;
    devolver(id: number): Promise<ReservaEntity>;
    countActivasByLibro(libroId: number): Promise<number>;
    findByUsuario(usuarioId: number): Promise<ReservaEntity[]>;
}