import dotenv from 'dotenv';
import path from 'path';
import { app } from './app';
import { initdatabase } from './infrastructure/database/initdatabase';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), 'src/.env') });

const PORT = Number(process.env.PORT) || 3000;

async function start() {
    try {
        await initdatabase();
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start the server:', error);
        process.exit(1);
    }
}

start();
