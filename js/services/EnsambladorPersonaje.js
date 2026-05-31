export class EnsambladorPersonaje {
    // Atributos privados invisibles desde el exterior
    #componentesPorSlot;
    #humanidadMaxima;

    constructor(componentesIniciales = [], humanidadMaxima = 100) {
        this.#componentesPorSlot = new Map();
        this.#humanidadMaxima = humanidadMaxima;
        componentesIniciales.forEach((componente) => this.equipar(componente));
    }

    equipar(componente) {
        const costoActual = this.#componentesPorSlot.get(componente.slot)?.costoHumanidad ?? 0;
        const costoPropuesto = this.costoHumanidadTotal - costoActual + componente.costoHumanidad;

        if (costoPropuesto > this.#humanidadMaxima) {
            throw new Error("No hay humanidad suficiente para instalar ese componente.");
        }

        this.#componentesPorSlot.set(componente.slot, componente);
        return componente.activarMecanismo();
    }

    obtener(slot) {
        return this.#componentesPorSlot.get(slot) ?? null;
    }

    get componentes() {
        return Array.from(this.#componentesPorSlot.values());
    }

    get costoHumanidadTotal() {
        return this.componentes.reduce((total, componente) => total + componente.costoHumanidad, 0);
    }

    get humanidadRestante() {
        return this.#humanidadMaxima - this.costoHumanidadTotal;
    }

    get humanidadMaxima() {
        return this.#humanidadMaxima;
    }
}
