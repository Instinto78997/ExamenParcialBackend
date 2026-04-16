"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaController = void 0;
class ReservaController {
    constructor(reservaService) {
        this.reservaService = reservaService;
        this.create = async (req, res) => {
            try {
                const data = req.body;
                const reserva = await this.reservaService.create(data);
                res.status(201).json({
                    success: true,
                    message: 'Reserva creada exitosamente',
                    data: reserva
                });
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findAll = async (req, res) => {
            try {
                const reservas = await this.reservaService.findAll();
                res.json({
                    success: true,
                    data: reservas
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findByUsuario = async (req, res) => {
            try {
                const usuarioId = parseInt(req.params.usuarioId);
                const reservas = await this.reservaService.findByUsuario(usuarioId);
                res.json({
                    success: true,
                    data: reservas
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.cancelar = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const reserva = await this.reservaService.cancelar(id);
                res.json({
                    success: true,
                    message: 'Reserva cancelada exitosamente',
                    data: reserva
                });
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.devolver = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const reserva = await this.reservaService.devolver(id);
                res.json({
                    success: true,
                    message: 'Libro devuelto exitosamente',
                    data: reserva
                });
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        };
    }
}
exports.ReservaController = ReservaController;
