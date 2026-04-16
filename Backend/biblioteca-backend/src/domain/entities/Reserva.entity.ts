export enum EstadoReserva {
    ACTIVA = 'activa',
    DEVUELTA = 'devuelta',
    CANCELADA = 'cancelada'
}

export class ReservaEntity {
    constructor(
        public id: number | null,
        public usuarioId: number,
        public libroId: number,
        public fechaReserva: Date,
        public fechaDevolucionEsperada: Date,
        public fechaDevolucionReal: Date | null,
        public estado: EstadoReserva,
        public createdAt?: Date,
        public updatedAt?: Date
    ) {}

    static create(usuarioId: number, libroId: number, fechaDevolucionEsperada: Date): ReservaEntity {
        return new ReservaEntity(
            null,
            usuarioId,
            libroId,
            new Date(),
            fechaDevolucionEsperada,
            null,
            EstadoReserva.ACTIVA
        );
    }

    cancelar(): void {
        if (this.estado !== EstadoReserva.ACTIVA) {
            throw new Error('Solo se pueden cancelar reservas activas');
        }
        this.estado = EstadoReserva.CANCELADA;
    }

    devolver(): void {
        if (this.estado !== EstadoReserva.ACTIVA) {
            throw new Error('Solo se pueden devolver reservas activas');
        }
        this.estado = EstadoReserva.DEVUELTA;
        this.fechaDevolucionReal = new Date();
    }
}