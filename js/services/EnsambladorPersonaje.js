export class EnsambladorPersonaje {

    #componentesPorSlot = {};
    #humanidadMaxima = 100;

    constructor(componentesIniciales = []) {
        componentesIniciales.forEach(componente => {
        this.equipar(componente);
        });
    }

    get humanidadRestante() {
        const costoTotal = Object.values(this.#componentesPorSlot).reduce(
        (acumulador, comp) => acumulador + comp.costoHumanidad, 
        0
        );
        return Math.max(0, this.#humanidadMaxima - costoTotal);
    }

    get componentes() {
        return Object.values(this.#componentesPorSlot);
    }

    obtener(slot) {
        return this.#componentesPorSlot[slot] || null;
    }

    equipar(nuevoComponente) {
    
        if (this.humanidadRestante - nuevoComponente.costoHumanidad < 0) {
        throw new Error("Psicosis cibernética inminente: ¡No te queda suficiente humanidad para este implante!");
        }
        this.#componentesPorSlot[nuevoComponente.slot] = nuevoComponente;
    }

    desinstalar(slot) {
        if (this.#componentesPorSlot[slot]) {
        delete this.#componentesPorSlot[slot];
        }
    }
}