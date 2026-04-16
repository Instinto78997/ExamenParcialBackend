"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaController = void 0;
class CategoriaController {
    constructor(categoriaService) {
        this.categoriaService = categoriaService;
        this.create = async (req, res) => {
            try {
                const data = req.body;
                const categoria = await this.categoriaService.create(data);
                res.status(201).json({
                    success: true,
                    message: 'Categoría creada exitosamente',
                    data: categoria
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
                const categorias = await this.categoriaService.findAll();
                res.json({
                    success: true,
                    data: categorias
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
                const categoria = await this.categoriaService.findById(id);
                if (!categoria) {
                    res.status(404).json({
                        success: false,
                        message: 'Categoría no encontrada'
                    });
                    return;
                }
                res.json({
                    success: true,
                    data: categoria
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
                const categoria = await this.categoriaService.update(id, data);
                res.json({
                    success: true,
                    message: 'Categoría actualizada exitosamente',
                    data: categoria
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
                await this.categoriaService.delete(id);
                res.json({
                    success: true,
                    message: 'Categoría eliminada exitosamente'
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
exports.CategoriaController = CategoriaController;
