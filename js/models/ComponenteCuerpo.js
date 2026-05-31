export class ComponenteCuerpo {
    static slotsPermitidos = ["A", "B", "C", "D", "E"];
    static rarezasPermitidas = ["COMMON", "RARE", "EPIC"];

    constructor({ nombre, slot, rareza, costoHumanidad, poder }) {
        if (!ComponenteCuerpo.slotsPermitidos.includes(slot)) {
        throw new Error(`Ranura/Slot no permitido: ${slot}`);
        }
        if (!ComponenteCuerpo.rarezasPermitidas.includes(rareza)) {
        throw new Error(`Rareza no permitida: ${rareza}`);
        }
        this.nombre = nombre;
        this.slot = slot;
        this.rareza = rareza;
        this.costoHumanidad = Number(costoHumanidad || 0);
        this.poder = Number(poder || 0);
    }

    obtenerFicha() {
        return `[${this.rareza}] ${this.nombre} (Slot ${this.slot}) - Poder: ${this.poder}`;
    }
}