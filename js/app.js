import datos from "../data/data.json" with { type: "json" };
import { Gift } from "./clases.js";

const cuerpoTabla = document.querySelector("#cuerpo-tabla");
let modalEditar = new bootstrap.Modal(document.getElementById("modalEditar"));

/* ============================================================
   1. FUNCIÓN: Cargar datos en el modal para editar
   ============================================================ */
function cargarParaEditar(event) {
  const id = Number(event.currentTarget.dataset.id);
  const gift = datos.find((item) => item.id === id);

  // Rellenar inputs del modal
  document.querySelector("#edit-id").value = gift.id;
  document.querySelector("#edit-gift").value = gift.gift;
  document.querySelector("#edit-tipo").value = gift.tipo;
  document.querySelector("#edit-precio").value = gift.precio;
  document.querySelector("#edit-tiempo").value = gift.tiempo;
  document.querySelector("#edit-imagen").value = gift.imagen;

  modalEditar.show();
}

/* ============================================================
   2. FUNCIÓN: Cargar tabla
   ============================================================ */
const cargarTabla = () => {
  cuerpoTabla.innerHTML = "";

  datos.map((item) => {
    const fila = document.createElement("tr");

    const celdas = `
      <th>${item.gift}</th>
      <td>${item.tipo}</td>
      <td>${item.tiempo}</td>
      <td>$${item.precio}</td>
      <td>
        <div class="d-flex gap-2">
          <button 
            class="btn btn-outline-warning btn-editar"
            data-id="${item.id}">
            <i class="fa-solid fa-pencil"></i>
          </button>

          <button 
            class="btn btn-outline-danger"
            onclick="borrarGift(${item.id})">
            <i class="fa-regular fa-circle-xmark"></i>
          </button>
        </div>
      </td>
    `;

    fila.innerHTML = celdas;
    cuerpoTabla.append(fila);
  });

  // Activar botones editar
  document.querySelectorAll(".btn-editar").forEach((btn) => {
    btn.addEventListener("click", cargarParaEditar);
  });
};

// GUARDAR CAMBIOS DESDE EL MODAL
document.getElementById("btnGuardarCambios").addEventListener("click", () => {
    
  const id = Number(document.querySelector("#edit-id").value);

  // Buscar objeto original
  const index = datos.findIndex(item => item.id === id);

  // Actualizar valores
  datos[index].gift = document.querySelector("#edit-gift").value;
  datos[index].tipo = document.querySelector("#edit-tipo").value;
  datos[index].precio = document.querySelector("#edit-precio").value;
  datos[index].tiempo = document.querySelector("#edit-tiempo").value;
  datos[index].imagen = document.querySelector("#edit-imagen").value;

  // Refrescar tabla
  cargarTabla();

  // Cerrar modal
  modalEditar.hide();
});



/* ============================================================
   3. FUNCIÓN: Agregar nuevas gift cards
   ============================================================ */
const agregarGift = (event) => {
  event.preventDefault();

  let id = datos.length > 0 ? datos.at(-1).id + 1 : 1;
  let gift = document.querySelector("#gift").value;
  let tipo = document.querySelector("#tipo").value;
  let precio = document.querySelector("#precio").value;
  let tiempo = document.querySelector("#tiempo").value;
  let imagen = document.querySelector("#imagen").value;

  datos.push(new Gift(id, gift, tipo, precio, tiempo, imagen));
  document.querySelector("#formGift").reset();
  cargarTabla();
};

/* ============================================================
   4. FUNCIÓN: Borrar gift
   ============================================================ */
window.borrarGift = (id) => {
  let index = datos.findIndex((item) => item.id == id);

  let validar = confirm(
    `¿Está seguro/a que quiere eliminar la gift card "${datos[index].gift}"?`
  );

  if (validar) {
    datos.splice(index, 1);
    cargarTabla();
  }
};

/* ============================================================
   5. EVENTOS
   ============================================================ */
document
  .querySelector("#formGift")
  .addEventListener("submit", agregarGift);

/* ============================================================
   6. INICIALIZAR TABLA
   ============================================================ */
cargarTabla();
