"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroController = void 0;
class LibroController {
    constructor(libroService) {
        this.libroService = libroService;
        this.create = async (req, res) => {
            try {
                const data = req.body;
                const libro = await this.libroService.create(data);
                res.status(201).json({
                    success: true,
                    message: 'Libro creado exitosamente',
                    data: libro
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
                const libros = await this.libroService.findAll();
                res.json({
                    success: true,
                    data: libros
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findDisponibles = async (req, res) => {
            try {
                const libros = await this.libroService.findDisponibles();
                res.json({
                    success: true,
                    data: libros
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.findById = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const libro = await this.libroService.findById(id);
                if (!libro) {
                    res.status(404).json({
                        success: false,
                        message: 'Libro no encontrado'
                    });
                    return;
                }
                res.json({
                    success: true,
                    data: libro
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.update = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const data = req.body;
                const libro = await this.libroService.update(id, data);
                res.json({
                    success: true,
                    message: 'Libro actualizado exitosamente',
                    data: libro
                });
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        };
        this.delete = async (req, res) => {
            try {
                const id = parseInt(req.params.id);
                await this.libroService.delete(id);
                res.json({
                    success: true,
                    message: 'Libro eliminado exitosamente'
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
exports.LibroController = LibroController;
