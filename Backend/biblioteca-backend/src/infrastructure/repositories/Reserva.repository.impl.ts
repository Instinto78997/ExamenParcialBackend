import { IReservaRepository } from '../../domain/repositories/IReserva.repository';
import { ReservaEntity, EstadoReserva } from '../../domain/entities/Reserva.entity';
import { ReservaModel, LibroModel, sequelize } from '../database/models';

export class ReservaRepositoryImpl implements IReservaRepository {
    async create(reserva: ReservaEntity): Promise<ReservaEntity> {
        const transaction = await sequelize.transaction();

        try {
            const created = await ReservaModel.create({
                usuario_id: reserva.usuarioId,
                libro_id: reserva.libroId,
                fecha_reserva: reserva.fechaReserva,
                fecha_devolucion_esperada: reserva.fechaDevolucionEsperada,
                estado: reserva.estado
            }, { transaction });
            
            await LibroModel.decrement('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libroId },
                transaction
            });

            await transaction.commit();
            return await this.findById(created.id) as ReservaEntity;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async findAll(): Promise<ReservaEntity[]> {
        const reservas = await ReservaModel.findAll({
            order: [['created_at', 'DESC']]
        });
        return reservas.map(r => new ReservaEntity(
            r.id, r.usuario_id, r.libro_id, r.fecha_reserva,
            r.fecha_devolucion_esperada, r.fecha_devolucion_real,
            r.estado as EstadoReserva, r.created_at, r.updated_at
        ));
    }

    async findById(id: number): Promise<ReservaEntity | null> {
        const reserva = await ReservaModel.findByPk(id);
        if (!reserva) return null;
        return new ReservaEntity(
            reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva,
            reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real,
            reserva.estado as EstadoReserva, reserva.created_at, reserva.updated_at
        );
    }

    async cancelar(id: number): Promise<ReservaEntity> {
        const transaction = await sequelize.transaction();

        const reserva = await ReservaModel.findByPk(id, { transaction });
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
            
            await LibroModel.increment('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libro_id },
                transaction
            });

            await transaction.commit();
            await reserva.reload();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }

        return new ReservaEntity(
            reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva,
            reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real,
            reserva.estado as EstadoReserva, reserva.created_at, reserva.updated_at
        );
    }

    async devolver(id: number): Promise<ReservaEntity> {
        const transaction = await sequelize.transaction();

        const reserva = await ReservaModel.findByPk(id, { transaction });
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
            
            await LibroModel.increment('ejemplares_disponibles', {
                by: 1,
                where: { id: reserva.libro_id },
                transaction
            });

            await transaction.commit();
            await reserva.reload();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }

        return new ReservaEntity(
            reserva.id, reserva.usuario_id, reserva.libro_id, reserva.fecha_reserva,
            reserva.fecha_devolucion_esperada, reserva.fecha_devolucion_real,
            reserva.estado as EstadoReserva, reserva.created_at, reserva.updated_at
        );
    }

    async countActivasByLibro(libroId: number): Promise<number> {
        return await ReservaModel.count({
            where: {
                libro_id: libroId,
                estado: 'activa'
            }
        });
    }

    async findByUsuario(usuarioId: number): Promise<ReservaEntity[]> {
        const reservas = await ReservaModel.findAll({
            where: { usuario_id: usuarioId },
            order: [['created_at', 'DESC']]
        });
        return reservas.map(r => new ReservaEntity(
            r.id, r.usuario_id, r.libro_id, r.fecha_reserva,
            r.fecha_devolucion_esperada, r.fecha_devolucion_real,
            r.estado as EstadoReserva, r.created_at, r.updated_at
        ));
    }
}
