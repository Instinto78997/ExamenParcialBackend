"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaRepositoryImpl = void 0;
const Reserva_entity_1 = require("../../domain/entities/Reserva.entity");
const models_1 = require("../database/models");
class ReservaRepositoryImpl {
    async create(reserva) {
        const transaction = await models_1.sequelize.transaction();
        try {
            const created = await models_1.ReservaModel.create({
                usuario_id: reserva.usuarioId,
                libro_id: reserva.libroId,
                fecha_reserva: reserva.fechaReserva,
                fecha_devolucion_esperada: reserva.fechaDevolucionEsperada,
                estado: reserva.estado
            }, { transaction });
            await models_1.LibroModel.decrement('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libroId },
                transaction
            });
            await transaction.commit();
            return await this.findById(created.id);
        }
        catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
    async findAll() {
        const reservas = await models_1.ReservaModel.findAll({
            order: [['created_at', 'DESC']]
        });
        return reservas.map(r => new Reserva_entity_1.ReservaEntity(r.id, r.usuario_id, r.libro_id, r.fecha_reserva, r.fecha_devolucion_esperada, r.fecha_devolucion_real, r.estado, r.created_at, r.updated_at));
    }
    async findById(id) {
        const reserva = await models_1.ReservaModel.findByPk(id);
        if (!reserva)
            return null;
        return new Reserva_entity_1.ReservaEntity(reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva, reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real, reserva.estado, reserva.created_at, reserva.updated_at);
    }
    async cancelar(id) {
        const transaction = await models_1.sequelize.transaction();
        const reserva = await models_1.ReservaModel.findByPk(id, { transaction });
        if (!reserva) {
            await transaction.rollback();
            throw new Error('Reserva no encontrada');
        }
        if (reserva.estado !== 'activa') {
            await transaction.rollback();
            throw new Error('Solo reservas activas');
        }
        try {
            await reserva.update({ estado: 'cancelada' }, { transaction });
            await models_1.LibroModel.increment('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libro_id },
                transaction
            });
            await transaction.commit();
            await reserva.reload();
        }
        catch (error) {
            await transaction.rollback();
            throw error;
        }
        return new Reserva_entity_1.ReservaEntity(reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva, reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real, reserva.estado, reserva.created_at, reserva.updated_at);
    }
    async devolver(id) {
        const transaction = await models_1.sequelize.transaction();
        const reserva = await models_1.ReservaModel.findByPk(id, { transaction });
        if (!reserva) {
            await transaction.rollback();
            throw new Error('Reserva no encontrada');
        }
        if (reserva.estado !== 'activa') {
            await transaction.rollback();
            throw new Error('Solo reservas activas');
        }
        try {
            await reserva.update({
                estado: 'devuelta',
                fecha_devolucion_real: new Date()
            }, { transaction });
            await models_1.LibroModel.increment('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libro_id },
                transaction
            });
            await transaction.commit();
            await reserva.reload();
        }
        catch (error) {
            await transaction.rollback();
            throw error;
        }
        return new Reserva_entity_1.ReservaEntity(reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva, reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real, reserva.estado, reserva.created_at, reserva.updated_at);
    }
    async countActivasByLibro(libroId) {
        return await models_1.ReservaModel.count({
            where: {
                libro_id: libroId,
                estado: 'activa'
            }
        });
    }
    async findByUsuario(usuarioId) {
        const reservas = await models_1.ReservaModel.findAll({
            where: { usuario_id: usuarioId },
            order: [['created_at', 'DESC']]
        });
        return reservas.map(r => new Reserva_entity_1.ReservaEntity(r.id, r.usuario_id, r.libro_id, r.fecha_reserva, r.fecha_devolucion_esperada, r.fecha_devolucion_real, r.estado, r.created_at, r.updated_at));
    }
}
exports.ReservaRepositoryImpl = ReservaRepositoryImpl;
