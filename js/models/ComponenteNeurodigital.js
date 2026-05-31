import { ComponenteCuerpo } from "./ComponenteCuerpo.js";

export class ComponenteNeurodigital extends ComponenteCuerpo {

    #procesamiento;

    constructor(datos) {
        super(datos); 
        this.#procesamiento = Number(datos.procesamiento || 0);
    }

    get procesamiento() {
        return this.#procesamiento;
    }

    obtenerFicha() {
        return `${super.obtenerFicha()} | Procesamiento: ${this.#procesamiento} TFlops`;
    }
}
