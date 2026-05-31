export class ComponenteCuerpo {
        // Definición de reglas estáticas inmutables del dominio
    static slotsPermitidos = ["A", "B", "C", "D", "E"];
    static rarezasPermitidas = ["COMMON", "RARE", "EPIC"];
      // Atributos protegidos por diseño (almacenados como propiedades públicas pero validados)
    #nombre;
    #slot;
    #rareza;
    #costoHumanidad;
    #poder;

    constructor({ nombre, slot, rareza, costoHumanidad, poder }) {
        this.setNombre(nombre);
        this.setSlot(slot);
        this.setRareza(rareza);
        this.setCostoHumanidad(costoHumanidad);
        this.setPoder(poder);
    }

    get nombre() {
        return this.#nombre;
    }

    get slot() {
        return this.#slot;
    }

    get rareza() {
        return this.#rareza;
    }

    get costoHumanidad() {
        return this.#costoHumanidad;
    }

    get poder() {
        return this.#poder;
    }

    setNombre(nombre) {
        const limpio = String(nombre ?? "").trim().toUpperCase();
        if (!/^[A-Z0-9_]{3,32}$/.test(limpio)) {
            throw new Error("El nombre debe usar 3 a 32 caracteres: letras, numeros o guion bajo.");
        }
        this.#nombre = limpio;
    }

    setSlot(slot) {
        const normalizado = String(slot ?? "").toUpperCase();
        if (!ComponenteCuerpo.slotsPermitidos.includes(normalizado)) {
            throw new Error("La ranura debe estar entre Slot A y Slot E.");
        }
        this.#slot = normalizado;
    }

    setRareza(rareza) {
        const normalizada = String(rareza ?? "").toUpperCase();
        if (!ComponenteCuerpo.rarezasPermitidas.includes(normalizada)) {
            throw new Error("La rareza debe ser COMMON, RARE o EPIC.");
        }
        this.#rareza = normalizada;
    }

    setCostoHumanidad(costo) {
        const numero = Number(costo);
        if (!Number.isInteger(numero) || numero < 0 || numero > 100) {
            throw new Error("El costo de humanidad debe ser un entero entre 0 y 100.");
        }
        this.#costoHumanidad = numero;
    }

    setPoder(poder) {
        const numero = Number(poder);
        if (!Number.isInteger(numero) || numero < 1 || numero > 999) {
            throw new Error("El poder debe ser un entero entre 1 y 999.");
        }
        this.#poder = numero;
    }

    activarMecanismo() {
        throw new Error("Cada subclase debe implementar su propio mecanismo.");
    }

    toPlainObject() {
        return {
            nombre: this.nombre,
            slot: this.slot,
            rareza: this.rareza,
            costoHumanidad: this.costoHumanidad,
            poder: this.poder,
            mecanismo: this.activarMecanismo()
        };
    }
}
