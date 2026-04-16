export interface ReservaDTO {
    id: number;
    usuarioId: number;
    libroId: number;
    fechaReserva: Date;
    fechaDevolucionEsperada: Date;
    fechaDevolucionReal: Date | null;
    estado: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CreateReservaDTO {
    usuarioId: number;
    libroId: number;
    fechaDevolucionEsperada: Date;
}

export interface UsuarioReservaDTO {
    id: number;
    nombre: string;
    email: string;
}