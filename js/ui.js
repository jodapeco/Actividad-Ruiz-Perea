import { ComponenteBiomecanico } from "./models/ComponenteBiomecanico.js";
import { ComponenteNeurodigital } from "./models/ComponenteNeurodigital.js";
import { EnsambladorPersonaje } from "./services/EnsambladorPersonaje.js";

const slotNombres = {
    A: "HEAD",
    B: "TORSO",
    C: "LEFT ARM",
    D: "RIGHT ARM",
    E: "LEGS"
};

const form = document.querySelector("#component-form");
const tipoSelect = document.querySelector("#component-type");
const dynamicField = document.querySelector("#dynamic-field");
const feedback = document.querySelector("#form-feedback");
const installedList = document.querySelector("#installed-list");
const humanityLabel = document.querySelector("#humanity-label");
const humanityBar = document.querySelector("#humanity-bar");
const humanityTrack = document.querySelector(".humanity-track");

const ensamblador = new EnsambladorPersonaje([
    new ComponenteBiomecanico({
        nombre: "CYBER_JACKET_L2",
        slot: "B",
        rareza: "RARE",
        costoHumanidad: 12,
        poder: 75,
        resistencia: 40
    }),
    new ComponenteBiomecanico({
        nombre: "CARGO_PANTS",
        slot: "E",
        rareza: "COMMON",
        costoHumanidad: 0,
        poder: 20,
        resistencia: 18
    })
]);

function crearComponente(datosFormulario) {
    const base = {
        nombre: datosFormulario.get("name"),
        slot: datosFormulario.get("slot"),
        rareza: datosFormulario.get("rarity"),
        costoHumanidad: datosFormulario.get("humanityCost"),
        poder: datosFormulario.get("power")
    };

    if (datosFormulario.get("componentType") === "neurodigital") {
        return new ComponenteNeurodigital({
            ...base,
            procesamiento: datosFormulario.get("processing")
        });
    }

    return new ComponenteBiomecanico({
        ...base,
        resistencia: datosFormulario.get("resistance")
    });
}

function actualizarCampoEspecial() {
    const esNeurodigital = tipoSelect.value === "neurodigital";
    dynamicField.innerHTML = esNeurodigital
        ? '<label for="processing">Processing:</label><input id="processing" name="processing" type="number" value="60" min="1" max="100">'
        : '<label for="resistance">Resistance:</label><input id="resistance" name="resistance" type="number" value="40" min="1" max="100">';
}

function actualizarRanuras() {
    // Consulta en el modelo de dominio encapsulado si existe un implante activo
    Object.keys(slotNombres).forEach((slot) => {
        const componente = ensamblador.obtener(slot);
        // Elemento DOM: Tarjeta de llamada de información lateral (Callout Card)
        const tarjeta = document.querySelector(`[data-slot-card="${slot}"]`);
         // Elementos DOM: Secciones de la silueta anatómica afectadas (pueden ser múltiples, p.ej. en LEGS)
        const formas = document.querySelectorAll(`[data-slot-shape="${slot}"]`);

        tarjeta.classList.toggle("equipped", Boolean(componente));
        tarjeta.querySelector("strong").textContent = componente
            ? `[EQUIPPED: ${componente.nombre}]`
            : "[OPEN]";

        formas.forEach((forma) => {
            forma.classList.toggle("equipped", Boolean(componente));
        });
    });
}

function actualizarHumanidad() {
    const restante = ensamblador.humanidadRestante;
    const porcentaje = Math.max(0, Math.min(100, restante));

    humanityLabel.textContent = `Humanity [Bar: ${restante}/${ensamblador.humanidadMaxima}]`;
    humanityBar.style.width = `${porcentaje}%`;
    humanityTrack.setAttribute("aria-valuenow", String(restante));
}

function actualizarListaInstalados() {
    const nombres = ensamblador.componentes.map((componente) => componente.nombre);
    installedList.textContent = `[List: ${nombres.join(", ") || "EMPTY"}]`;
}

function renderizar() {
    actualizarRanuras();
    actualizarHumanidad();
    actualizarListaInstalados();
}

tipoSelect.addEventListener("change", actualizarCampoEspecial);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";

    try {
        const componente = crearComponente(new FormData(form));
        const mensaje = ensamblador.equipar(componente);
        feedback.textContent = mensaje;
        renderizar();
    } catch (error) {
        feedback.textContent = error.message;
    }
});

actualizarCampoEspecial();
renderizar();
