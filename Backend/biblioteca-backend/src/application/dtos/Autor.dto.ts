export interface AutorDTO {
    id: number;
    nombre: string;
    apellido: string;
    nacionalidad: string | null;
    createdAt?: Date;
    updatedAt?: Date;
}