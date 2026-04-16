"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaService = void 0;
const Reserva_entity_1 = require("../../domain/entities/Reserva.entity");
class ReservaService {
    constructor(reservaRepository, libroRepository, usuarioRepository) {
        this.reservaRepository = reservaRepository;
        this.libroRepository = libroRepository;
        this.usuarioRepository = usuarioRepository;
    }
    async create(data) {
        const usuario = await this.usuarioRepository.findById(data.usuarioId);
        if (!usuario)
            throw new Error('Usuario no encontrado');
        const libro = await this.libroRepository.findById(data.libroId);
        if (!libro)
            throw new Error('Libro no encontrado');
        if (libro.ejemplaresDisponibles <= 0) {
            throw new Error('No hay ejemplares disponibles');
        }
        const reserva = Reserva_entity_1.ReservaEntity.create(data.usuarioId, data.libroId, new Date(data.fechaDevolucionEsperada));
        const saved = await this.reservaRepository.create(reserva);
        return this.toDTO(saved);
    }
    async findAll() {
        const reservas = await this.reservaRepository.findAll();
        return reservas.map(r => this.toDTO(r));
    }
    async findById(id) {
        const reserva = await this.reservaRepository.findById(id);
        if (!reserva)
            return null;
        return this.toDTO(reserva);
    }
    async cancelar(id) {
        const reserva = await this.reservaRepository.cancelar(id);
        return this.toDTO(reserva);
    }
    async devolver(id) {
        const reserva = await this.reservaRepository.devolver(id);
        return this.toDTO(reserva);
    }
    async findByUsuario(usuarioId) {
        const reservas = await this.reservaRepository.findByUsuario(usuarioId);
        return reservas.map(r => this.toDTO(r));
    }
    toDTO(entity) {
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
}
exports.ReservaService = ReservaService;
