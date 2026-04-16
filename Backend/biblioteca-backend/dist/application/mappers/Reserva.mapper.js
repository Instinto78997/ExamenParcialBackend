"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaMapper = void 0;
const Reserva_entity_1 = require("../../domain/entities/Reserva.entity");
class ReservaMapper {
    static toDTO(entity) {
        return {
            id: entity.id,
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
    static toEntity(dto) {
        return new Reserva_entity_1.ReservaEntity(dto.id, dto.usuarioId, dto.libroId, dto.fechaReserva, dto.fechaDevolucionEsperada, dto.fechaDevolucionReal, dto.estado, dto.createdAt, dto.updatedAt);
    }
}
exports.ReservaMapper = ReservaMapper;
