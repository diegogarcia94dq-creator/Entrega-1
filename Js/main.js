let gastos = JSON.parse(localStorage.getItem('gastos')) || [];

const inputMonto = document.getElementById('monto');
const inputCategoria = document.getElementById('categoria');
const btnAgregar = document.getElementById('btnAgregar');
const btnVaciar = document.getElementById('btnVaciar');
const lista = document.getElementById('listaGastos');
const totalSpan = document.getElementById('total');

function mostrarGastos() {
  lista.innerHTML = '';
  gastos.forEach((gasto, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${gasto.monto}: $${gasto.categoria} <button onclick="eliminarGasto(${index})">Eliminar</button>`;
    lista.appendChild(li);
  });
  calcularTotal();
}

function calcularTotal() {
    const total = gastos.reduce((acum, gasto) => acum + gasto.monto, 0);
    totalSpan.textContent = `Total: $${total}`;
}

btnAgregar.addEventListener('click', () => {
  const monto = parseFloat(inputMonto.value);
  const categoria = inputCategoria.value;

  if (!isNaN(monto) && categoria !== "") {
    const nuevoGasto = {monto: monto, categoria: categoria};
    gastos.push(nuevoGasto);
    guardarStorage();
    mostrarGastos();
    inputMonto.value = '';
    inputCategoria.value = '';
  }
});

function guardarStorage() {
  localStorage.setItem('gastos', JSON.stringify(gastos));
}

function eliminarGasto(index) {
  gastos.splice(index, 1);
  guardarStorage();
  mostrarGastos();
}

function editarGasto(index) {
  const nuevoMonto = prompt("Nuevo monto:");
  const nuevaCategoria = prompt("Nueva categoría:");

  if (!isNaN(parseFloat(nuevoMonto)) && nuevaCategoria !== "") {
    gastos[index].monto = parseFloat(nuevoMonto);
    gastos[index].categoria = nuevaCategoria;
    guardarStorage();
    mostrarGastos();
  }
}

btnVaciar.addEventListener("click", () => {
  gastos = [];
  localStorage.removeItem("gastos");
  mostrarGastos();
});

mostrarGastos();