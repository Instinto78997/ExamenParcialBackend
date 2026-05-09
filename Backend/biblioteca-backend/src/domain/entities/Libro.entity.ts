export class LibroEntity {
    constructor(
        public id: number | null,
        public titulo: string,
        public isbn: string,
        public anoPublicacion: number,
        public editorial: string,
        public portadaUrl: string | null,
        public ejemplaresTotal: number,
        public ejemplaresDisponibles: number,
        public categoriaId: number | null,
        public createdAt?: Date,
        public updatedAt?: Date
    ) {}

    static create(data: Partial<LibroEntity>): LibroEntity {
        return new LibroEntity(
            null,
            data.titulo!,
            data.isbn!,
            data.anoPublicacion!,
            data.editorial!,
            data.portadaUrl || null,
            data.ejemplaresTotal || 1,
            data.ejemplaresDisponibles || 1,
            data.categoriaId || null
        );
    }

    estaDisponible(): boolean {
        return this.ejemplaresDisponibles > 0;
    }

    prestar(): void {
        if (!this.estaDisponible()) {
            throw new Error('No hay ejemplares disponibles');
        }
        this.ejemplaresDisponibles--;
    }

    devolver(): void {
        if (this.ejemplaresDisponibles >= this.ejemplaresTotal) {
            throw new Error('Error en la devolución');
        }
        this.ejemplaresDisponibles++;
    }
}
