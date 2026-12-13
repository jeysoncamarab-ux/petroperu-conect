const botonesPerfil = [...document.querySelectorAll(".profile")];
const pantallas = [...document.querySelectorAll(".screen")];

function mostrarPantalla(nombre) {
  pantallas.forEach((pantalla) => pantalla.classList.toggle("active", pantalla.id === nombre));
  botonesPerfil.forEach((boton) => {
    const seleccionado = boton.dataset.screen === nombre;
    boton.classList.toggle("active", seleccionado);
    boton.setAttribute("aria-pressed", String(seleccionado));
  });
}

botonesPerfil.forEach((boton) => {
  boton.addEventListener("click", () => mostrarPantalla(boton.dataset.screen));
});

document.getElementById("route-form").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const destino = document.getElementById("destination").value.trim();
  if (!destino) return;
  document.getElementById("route-result").textContent =
    "Ruta consultada: " + destino + ". Los datos de estaciones son referenciales.";
  const respuesta = document.getElementById("route-assistant");
  respuesta.hidden = false;
  respuesta.textContent =
    "Asistente IA: revisa las estaciones que aparecen en el mapa y selecciona la alternativa que mejor se adapte a tu recorrido.";
});

document.getElementById("supply-form").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const empresa = document.getElementById("company").value.trim();
  const combustible = document.getElementById("fuel").value;
  const volumen = document.getElementById("volume").value;
  const documentos = document.getElementById("documents").checked;
  const mensaje = document.getElementById("supply-feedback");
  const estado = document.getElementById("supply-status");

  if (!empresa || !combustible || !volumen) {
    mensaje.textContent = "Completa todos los datos para continuar.";
    return;
  }
  if (!documentos) {
    mensaje.textContent = "Falta confirmar los documentos requeridos. Verifica los documentos antes de enviar.";
    estado.textContent = "Estado: requiere documentación";
    return;
  }
  mensaje.textContent = "Los datos están completos. Revisa la información antes de confirmar.";
  estado.textContent = "Estado: revisión lista (demostración; no se envió una solicitud real).";
});

document.getElementById("vehicle-form").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const vehiculo = document.getElementById("vehicle").value.trim();
  const motor = document.getElementById("engine").value;
  if (!vehiculo || !motor) return;

  let recomendacion = "Verifica que el sistema y el combustible sean compatibles con tu vehículo.";
  if (motor === "Diésel") recomendacion = "Diésel, sujeto a las especificaciones del fabricante.";
  if (motor === "Gasolina") recomendacion = "Gasolina del octanaje indicado por el fabricante.";
  if (motor === "Híbrido") recomendacion = "Combustible indicado por el fabricante para el motor de combustión.";

  document.getElementById("fuel-advice").textContent = "Para " + vehiculo + ": " + recomendacion;
  document.getElementById("vehicle-feedback").textContent =
    "Esta orientación es referencial. Confirma siempre el combustible y octanaje en el manual de tu vehículo.";
});