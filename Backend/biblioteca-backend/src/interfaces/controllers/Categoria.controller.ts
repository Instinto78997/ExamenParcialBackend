import { Request, Response } from 'express';
import { ICategoriaService } from '../../application/services/ICategoria.service';
import { CreateCategoriaDTO, UpdateCategoriaDTO } from '../../application/dtos/Categoria.dto';

export class CategoriaController {
    constructor(private categoriaService: ICategoriaService) {}

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const data: CreateCategoriaDTO = req.body;
            const categoria = await this.categoriaService.create(data);
            res.status(201).json({
                success: true,
                message: 'Categoría creada exitosamente',
                data: categoria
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
            const categorias = await this.categoriaService.findAll();
            res.json({
                success: true,
                data: categorias
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    findById = async (req: Request, res: Response): Promise<void> => {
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
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    update = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);
            const data: UpdateCategoriaDTO = req.body;
            const categoria = await this.categoriaService.update(id, data);
            res.json({
                success: true,
                message: 'Categoría actualizada exitosamente',
                data: categoria
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };

    delete = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);
            await this.categoriaService.delete(id);
            res.json({
                success: true,
                message: 'Categoría eliminada exitosamente'
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };
}