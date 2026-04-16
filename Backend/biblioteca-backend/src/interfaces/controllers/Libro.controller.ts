import { Request, Response } from 'express';
import { ILibroService } from '../../application/services/ILibro.service';
import { CreateLibroDTO, UpdateLibroDTO } from '../../application/dtos/Libro.dto';

export class LibroController {
    constructor(private libroService: ILibroService) {}

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const data: CreateLibroDTO = req.body;
            const libro = await this.libroService.create(data);
            res.status(201).json({
                success: true,
                message: 'Libro creado exitosamente',
                data: libro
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
            const libros = await this.libroService.findAll();
            res.json({
                success: true,
                data: libros
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    findDisponibles = async (req: Request, res: Response): Promise<void> => {
        try {
            const libros = await this.libroService.findDisponibles();
            res.json({
                success: true,
                data: libros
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
            const data: UpdateLibroDTO = req.body;
            const libro = await this.libroService.update(id, data);
            res.json({
                success: true,
                message: 'Libro actualizado exitosamente',
                data: libro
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
            await this.libroService.delete(id);
            res.json({
                success: true,
                message: 'Libro eliminado exitosamente'
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };
}