import { Request, Response } from 'express';
import { IReservaService } from '../../application/services/IReserva.service';
import { CreateReservaDTO } from '../../application/dtos/Reserva.dto';

export class ReservaController {
    constructor(private reservaService: IReservaService) {}

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const data: CreateReservaDTO = req.body;
            const reserva = await this.reservaService.create(data);
            res.status(201).json({
                success: true,
                message: 'Reserva creada exitosamente',
                data: reserva
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };

    findAll = async (req: Request, res: Response): Promise<void> => {
        try {
            const reservas = await this.reservaService.findAll();
            res.json({
                success: true,
                data: reservas
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    findByUsuario = async (req: Request, res: Response): Promise<void> => {
        try {
            const usuarioId = parseInt(req.params.usuarioId);
            const reservas = await this.reservaService.findByUsuario(usuarioId);
            res.json({
                success: true,
                data: reservas
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    cancelar = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);
            const reserva = await this.reservaService.cancelar(id);
            res.json({
                success: true,
                message: 'Reserva cancelada exitosamente',
                data: reserva
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };

    devolver = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);
            const reserva = await this.reservaService.devolver(id);
            res.json({
                success: true,
                message: 'Libro devuelto exitosamente',
                data: reserva
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };
}