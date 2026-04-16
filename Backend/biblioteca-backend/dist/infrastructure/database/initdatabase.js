"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initdatabase = void 0;
const models_1 = require("./models");
const initdatabase = async () => {
    await models_1.sequelize.authenticate();
    await models_1.sequelize.sync({ alter: true });
    console.log('Base de datos sincronizada correctamente');
};
exports.initdatabase = initdatabase;
