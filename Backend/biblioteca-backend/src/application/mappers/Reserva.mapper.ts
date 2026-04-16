import { ReservaEntity, EstadoReserva } from '../../domain/entities/Reserva.entity';
import { ReservaDTO } from '../dtos/Reserva.dto';

export class ReservaMapper {
    static toDTO(entity: ReservaEntity): ReservaDTO {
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

    static toEntity(dto: ReservaDTO): ReservaEntity {
        return new ReservaEntity(
            dto.id,
            dto.usuarioId,
            dto.libroId,
            dto.fechaReserva,
            dto.fechaDevolucionEsperada,
            dto.fechaDevolucionReal,
            dto.estado as EstadoReserva,
            dto.createdAt,
            dto.updatedAt
        );
    }
}