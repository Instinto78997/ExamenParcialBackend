"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaEntity = exports.EstadoReserva = void 0;
var EstadoReserva;
(function (EstadoReserva) {
    EstadoReserva["ACTIVA"] = "activa";
    EstadoReserva["DEVUELTA"] = "devuelta";
    EstadoReserva["CANCELADA"] = "cancelada";
})(EstadoReserva || (exports.EstadoReserva = EstadoReserva = {}));
class ReservaEntity {
    constructor(id, usuarioId, libroId, fechaReserva, fechaDevolucionEsperada, fechaDevolucionReal, estado, createdAt, updatedAt) {
        this.id = id;
        this.usuarioId = usuarioId;
        this.libroId = libroId;
        this.fechaReserva = fechaReserva;
        this.fechaDevolucionEsperada = fechaDevolucionEsperada;
        this.fechaDevolucionReal = fechaDevolucionReal;
        this.estado = estado;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(usuarioId, libroId, fechaDevolucionEsperada) {
        return new ReservaEntity(null, usuarioId, libroId, new Date(), fechaDevolucionEsperada, null, EstadoReserva.ACTIVA);
    }
    cancelar() {
        if (this.estado !== EstadoReserva.ACTIVA) {
            throw new Error('Solo se pueden cancelar reservas activas');
        }
        this.estado = EstadoReserva.CANCELADA;
    }
    devolver() {
        if (this.estado !== EstadoReserva.ACTIVA) {
            throw new Error('Solo se pueden devolver reservas activas');
        }
        this.estado = EstadoReserva.DEVUELTA;
        this.fechaDevolucionReal = new Date();
    }
}
exports.ReservaEntity = ReservaEntity;
