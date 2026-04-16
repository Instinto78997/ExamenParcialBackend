export class CategoriaEntity {
    constructor(
        public id: number | null,
        public nombre: string,
        public descripcion: string | null,
        public createdAt?: Date,
        public updatedAt?: Date
    ) {}

    static create(nombre: string, descripcion?: string): CategoriaEntity {
        return new CategoriaEntity(null, nombre, descripcion || null);
    }

    update(nombre?: string, descripcion?: string): void {
        if (nombre) this.nombre = nombre;
        if (descripcion !== undefined) this.descripcion = descripcion;
    }
}