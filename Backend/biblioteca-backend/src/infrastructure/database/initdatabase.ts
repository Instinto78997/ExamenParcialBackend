import {
    sequelize,
    CategoriaModel,
    AutorModel,
    LibroModel,
    UsuarioModel,
    ReservaModel
} from './models';

type SeedLibro = {
    titulo: string;
    isbn: string;
    ano_publicacion: number;
    editorial: string;
    ejemplares_total: number;
    ejemplares_disponibles: number;
    categoria: string;
    fecha_devolucion_esperada: string | null;
    autores: Array<{ nombre: string; apellido: string }>;
};

const categoriasBase = [
    {
        nombre: 'Programacion',
        descripcion: 'Libros relacionados con desarrollo de software y tecnologia.'
    },
    {
        nombre: 'Bases de Datos',
        descripcion: 'Material sobre modelado, consultas y administracion de datos.'
    },
    {
        nombre: 'Ingenieria de Software',
        descripcion: 'Libros sobre analisis, arquitectura y buenas practicas.'
    }
];

const autoresBase = [
    { nombre: 'Robert', apellido: 'Martin', nacionalidad: 'Estados Unidos' },
    { nombre: 'Martin', apellido: 'Fowler', nacionalidad: 'Reino Unido' },
    { nombre: 'Abraham', apellido: 'Silberschatz', nacionalidad: 'Estados Unidos' },
    { nombre: 'Andrew', apellido: 'Tanenbaum', nacionalidad: 'Paises Bajos' },
    { nombre: 'Thomas', apellido: 'Cormen', nacionalidad: 'Estados Unidos' },
    { nombre: 'Erich', apellido: 'Gamma', nacionalidad: 'Suiza' },
    { nombre: 'Jon', apellido: 'Bentley', nacionalidad: 'Estados Unidos' },
    { nombre: 'Bjarne', apellido: 'Stroustrup', nacionalidad: 'Dinamarca' },
    { nombre: 'Andrew', apellido: 'Hunt', nacionalidad: 'Estados Unidos' },
    { nombre: 'David', apellido: 'Thomas', nacionalidad: 'Estados Unidos' },
    { nombre: 'Harold', apellido: 'Abelson', nacionalidad: 'Estados Unidos' }
];

const usuariosBase = [
    {
        nombre: 'Henry Menendez',
        email: 'henry.menendez@udv.edu.gt',
        telefono: '5555-0101',
        direccion: 'Guatemala'
    },
    {
        nombre: 'Usuario Demo',
        email: 'demo@udv.edu.gt',
        telefono: '5555-0102',
        direccion: 'Guatemala'
    }
];

const librosBase: SeedLibro[] = [
    {
        titulo: 'Clean Code',
        isbn: '9780132350884',
        ano_publicacion: 2008,
        editorial: 'Prentice Hall',
        ejemplares_total: 3,
        ejemplares_disponibles: 3,
        categoria: 'Programacion',
        fecha_devolucion_esperada: null,
        autores: [{ nombre: 'Robert', apellido: 'Martin' }]
    },
    {
        titulo: 'Refactoring',
        isbn: '9780201485677',
        ano_publicacion: 1999,
        editorial: 'Addison-Wesley',
        ejemplares_total: 2,
        ejemplares_disponibles: 2,
        categoria: 'Ingenieria de Software',
        fecha_devolucion_esperada: null,
        autores: [{ nombre: 'Martin', apellido: 'Fowler' }]
    },
    {
        titulo: 'Introduction to Algorithms',
        isbn: '9780262033848',
        ano_publicacion: 2009,
        editorial: 'MIT Press',
        ejemplares_total: 4,
        ejemplares_disponibles: 4,
        categoria: 'Ingenieria de Software',
        fecha_devolucion_esperada: null,
        autores: [{ nombre: 'Thomas', apellido: 'Cormen' }]
    },
    {
        titulo: 'Design Patterns',
        isbn: '9780201633610',
        ano_publicacion: 1994,
        editorial: 'Addison-Wesley',
        ejemplares_total: 2,
        ejemplares_disponibles: 2,
        categoria: 'Ingenieria de Software',
        fecha_devolucion_esperada: null,
        autores: [{ nombre: 'Erich', apellido: 'Gamma' }]
    },
    {
        titulo: 'The Pragmatic Programmer',
        isbn: '9780201616224',
        ano_publicacion: 1999,
        editorial: 'Addison-Wesley',
        ejemplares_total: 3,
        ejemplares_disponibles: 3,
        categoria: 'Programacion',
        fecha_devolucion_esperada: null,
        autores: [
            { nombre: 'Andrew', apellido: 'Hunt' },
            { nombre: 'David', apellido: 'Thomas' }
        ]
    },
    {
        titulo: 'Code Complete',
        isbn: '9780735619678',
        ano_publicacion: 2004,
        editorial: 'Microsoft Press',
        ejemplares_total: 1,
        ejemplares_disponibles: 0,
        categoria: 'Programacion',
        fecha_devolucion_esperada: '2026-04-22',
        autores: [{ nombre: 'Steve', apellido: 'McConnell' }]
    },
    {
        titulo: 'Database System Concepts',
        isbn: '9780073523323',
        ano_publicacion: 2010,
        editorial: 'McGraw-Hill',
        ejemplares_total: 1,
        ejemplares_disponibles: 0,
        categoria: 'Bases de Datos',
        fecha_devolucion_esperada: '2026-04-23',
        autores: [{ nombre: 'Abraham', apellido: 'Silberschatz' }]
    },
    {
        titulo: 'Structured Computer Organization',
        isbn: '9780132916523',
        ano_publicacion: 2012,
        editorial: 'Pearson',
        ejemplares_total: 1,
        ejemplares_disponibles: 0,
        categoria: 'Programacion',
        fecha_devolucion_esperada: '2026-04-24',
        autores: [{ nombre: 'Andrew', apellido: 'Tanenbaum' }]
    },
    {
        titulo: 'Programming Pearls',
        isbn: '9780201657883',
        ano_publicacion: 1999,
        editorial: 'Addison-Wesley',
        ejemplares_total: 1,
        ejemplares_disponibles: 0,
        categoria: 'Programacion',
        fecha_devolucion_esperada: '2026-04-25',
        autores: [{ nombre: 'Jon', apellido: 'Bentley' }]
    },
    {
        titulo: 'The C++ Programming Language',
        isbn: '9780321563842',
        ano_publicacion: 2013,
        editorial: 'Addison-Wesley',
        ejemplares_total: 1,
        ejemplares_disponibles: 0,
        categoria: 'Programacion',
        fecha_devolucion_esperada: '2026-04-26',
        autores: [{ nombre: 'Bjarne', apellido: 'Stroustrup' }]
    },
    {
        titulo: 'Structure and Interpretation of Computer Programs',
        isbn: '9780262510875',
        ano_publicacion: 1996,
        editorial: 'MIT Press',
        ejemplares_total: 2,
        ejemplares_disponibles: 2,
        categoria: 'Programacion',
        fecha_devolucion_esperada: null,
        autores: [{ nombre: 'Harold', apellido: 'Abelson' }]
    }
];

export async function initdatabase(): Promise<void> {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedBaseData();
}

async function seedBaseData(): Promise<void> {
    for (const categoria of categoriasBase) {
        await CategoriaModel.findOrCreate({
            where: { nombre: categoria.nombre },
            defaults: categoria
        });
    }

    for (const autor of autoresBase) {
        await AutorModel.findOrCreate({
            where: {
                nombre: autor.nombre,
                apellido: autor.apellido
            },
            defaults: autor
        });
    }

    await AutorModel.findOrCreate({
        where: {
            nombre: 'Steve',
            apellido: 'McConnell'
        },
        defaults: {
            nombre: 'Steve',
            apellido: 'McConnell',
            nacionalidad: 'Estados Unidos'
        }
    });

    for (const usuario of usuariosBase) {
        await UsuarioModel.findOrCreate({
            where: { email: usuario.email },
            defaults: usuario
        });
    }

    for (const libro of librosBase) {
        const categoria = await CategoriaModel.findOne({
            where: { nombre: libro.categoria }
        });

        if (!categoria) {
            continue;
        }

        const [libroModel] = await LibroModel.findOrCreate({
            where: { isbn: libro.isbn },
            defaults: {
                titulo: libro.titulo,
                isbn: libro.isbn,
                ano_publicacion: libro.ano_publicacion,
                editorial: libro.editorial,
                ejemplares_total: libro.ejemplares_total,
                ejemplares_disponibles: libro.ejemplares_disponibles,
                categoria_id: categoria.id
            }
        });

        await libroModel.update({
            titulo: libro.titulo,
            ano_publicacion: libro.ano_publicacion,
            editorial: libro.editorial,
            ejemplares_total: libro.ejemplares_total,
            ejemplares_disponibles: libro.ejemplares_disponibles,
            categoria_id: categoria.id
        });

        const autores = await Promise.all(
            libro.autores.map((autor) =>
                AutorModel.findOne({
                    where: {
                        nombre: autor.nombre,
                        apellido: autor.apellido
                    }
                })
            )
        );

        const autoresValidos = autores.filter((autor): autor is AutorModel => autor !== null);
        if (autoresValidos.length > 0) {
            await (libroModel as any).setAutores(autoresValidos.map((autor) => autor.id));
        }
    }

    await seedReservasDemo();
}

async function seedReservasDemo(): Promise<void> {
    const usuarioDemo = await UsuarioModel.findOne({
        where: { email: 'henry.menendez@udv.edu.gt' }
    });

    if (!usuarioDemo) {
        return;
    }

    for (const libro of librosBase.filter((item) => item.fecha_devolucion_esperada)) {
        const libroModel = await LibroModel.findOne({
            where: { isbn: libro.isbn }
        });

        if (!libroModel) {
            continue;
        }

        const [reserva] = await ReservaModel.findOrCreate({
            where: {
                usuario_id: usuarioDemo.id,
                libro_id: libroModel.id,
                estado: 'activa'
            },
            defaults: {
                usuario_id: usuarioDemo.id,
                libro_id: libroModel.id,
                fecha_reserva: new Date('2026-04-15'),
                fecha_devolucion_esperada: new Date(libro.fecha_devolucion_esperada as string),
                estado: 'activa'
            }
        });

        await reserva.update({
            fecha_reserva: new Date('2026-04-15'),
            fecha_devolucion_esperada: new Date(libro.fecha_devolucion_esperada as string),
            fecha_devolucion_real: null,
            estado: 'activa'
        });

        await libroModel.update({
            ejemplares_total: libro.ejemplares_total,
            ejemplares_disponibles: libro.ejemplares_disponibles
        });
    }
}
