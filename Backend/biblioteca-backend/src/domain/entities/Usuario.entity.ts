export class UsuarioEntity {
    constructor(
        public id: number | null,
        public nombre: string,
        public email: string,
        public telefono: string | null,
        public direccion: string | null,
        public fechaRegistro?: Date,
        public createdAt?: Date,
        public updatedAt?: Date
    ) {}

    static create(nombre: string, email: string, telefono?: string, direccion?: string): UsuarioEntity {
        return new UsuarioEntity(
            null,
            nombre,
            email,
            telefono || null,
            direccion || null,
            new Date()
        );
    }

    update(nombre?: string, email?: string, telefono?: string, direccion?: string): void {
        if (nombre) this.nombre = nombre;
        if (email) this.email = email;
        if (telefono !== undefined) this.telefono = telefono;
        if (direccion !== undefined) this.direccion = direccion;
    }
}