import { IReservaService } from './IReserva.service';
import { IReservaRepository } from '../../domain/repositories/IReserva.repository';
import { ILibroRepository } from '../../domain/repositories/ILibro.repository';
import { IUsuarioRepository } from '../../domain/repositories/IUsuario.repository';
import { ReservaEntity } from '../../domain/entities/Reserva.entity';
import { ReservaDTO, CreateReservaDTO } from '../dtos/Reserva.dto';

export class ReservaService implements IReservaService {
    constructor(
        private reservaRepository: IReservaRepository,
        private libroRepository: ILibroRepository,
        private usuarioRepository: IUsuarioRepository
    ) {}

    async create(data: CreateReservaDTO): Promise<ReservaDTO> {
        const usuario = await this.usuarioRepository.findById(data.usuarioId);
        if (!usuario) throw new Error('Usuario no encontrado');

        const libro = await this.libroRepository.findById(data.libroId);
        if (!libro) throw new Error('Libro no encontrado');

        if (libro.ejemplaresDisponibles <= 0) {
            throw new Error('No hay ejemplares disponibles');
        }

        const reserva = ReservaEntity.create(
            data.usuarioId,
            data.libroId,
            new Date(data.fechaDevolucionEsperada)
        );

        const saved = await this.reservaRepository.create(reserva);
        return this.toDTO(saved);
    }

    async findAll(): Promise<ReservaDTO[]> {
        const reservas = await this.reservaRepository.findAll();
        return reservas.map(r => this.toDTO(r));
    }

    async findById(id: number): Promise<ReservaDTO | null> {
        const reserva = await this.reservaRepository.findById(id);
        if (!reserva) return null;
        return this.toDTO(reserva);
    }

    async cancelar(id: number): Promise<ReservaDTO> {
        const reserva = await this.reservaRepository.cancelar(id);
        return this.toDTO(reserva);
    }

    async devolver(id: number): Promise<ReservaDTO> {
        const reserva = await this.reservaRepository.devolver(id);
        return this.toDTO(reserva);
    }

    async findByUsuario(usuarioId: number): Promise<ReservaDTO[]> {
        const reservas = await this.reservaRepository.findByUsuario(usuarioId);
        return reservas.map(r => this.toDTO(r));
    }

    private toDTO(entity: ReservaEntity): ReservaDTO {
        return {
            id: entity.id!,
            usuarioId: entity.usuarioId,
            libroId: entity.libroId,
            fechaReserva: entity.fechaReserva,
            fechaDevolucionEsperada: entity.fechaDevolucionEsperada,
            fechaDevolucionReal: entity.fechaDevolucionReal,
            estado: entity.estado,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt
        };
    }
}
