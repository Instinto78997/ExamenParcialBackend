import { sequelize } from './models';

export const initdatabase = async () => {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Base de datos sincronizada correctamente');
};
