import { ComponenteCuerpo } from "./ComponenteCuerpo.js";

export class ComponenteBiomecanico extends ComponenteCuerpo {
    #resistencia;

    constructor(datos) {
        super(datos);
        this.setResistencia(datos.resistencia);
    }

    get resistencia() {
        return this.#resistencia;
    }

    setResistencia(valor) {
        const numero = Number(valor);
        if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
            throw new Error("La resistencia biomecanica debe ser un entero entre 1 y 100.");
        }
        this.#resistencia = numero;
    }

    activarMecanismo() {
        return `Refuerzo biomecanico activo: resistencia ${this.resistencia}.`;
    }
}
