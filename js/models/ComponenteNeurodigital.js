import { ComponenteCuerpo } from "./ComponenteCuerpo.js";

export class ComponenteNeurodigital extends ComponenteCuerpo {
    #procesamiento;

    constructor(datos) {
        super(datos);
        this.setProcesamiento(datos.procesamiento);
    }

    get procesamiento() {
        return this.#procesamiento;
    }

    setProcesamiento(valor) {
        const numero = Number(valor);
        if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
            throw new Error("El procesamiento neurodigital debe ser un entero entre 1 y 100.");
        }
        this.#procesamiento = numero;
    }

    activarMecanismo() {
        return `Interfaz neurodigital activa: procesamiento ${this.procesamiento}.`;
    }
}
