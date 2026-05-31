import { ComponenteCuerpo } from "./ComponenteCuerpo.js";

export class ComponenteBiomecanico extends ComponenteCuerpo {

    #resistencia;

    constructor(datos) {
        super(datos); 
        this.#resistencia = Number(datos.resistencia || 0);
    }

    get resistencia() {
        return this.#resistencia;
    }

    obtenerFicha() {
        return `${super.obtenerFicha()} | Resistencia: ${this.#resistencia} N-m`;
    }
}