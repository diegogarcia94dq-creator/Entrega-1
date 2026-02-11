// Arrays para almacenar los datos
const montos = [];
const categorias = [];

function agregarGasto(monto, categoria, montosArray, categoriasArray) {
  montosArray.push(monto);
  categoriasArray.push(categoria);
  alert("Gasto agregado correctamente");
}

function mostrarGastos(montosArray, categoriasArray) {
  if (montosArray.length === 0) {
    console.log("No hay gastos registrados");
  } else {
    console.log("Listado de gastos:");
    for (let i = 0; i < montosArray.length; i++) {
      console.log((i + 1) + " - $" + montosArray[i] + " | " + categoriasArray[i]);
    }
  }
}

function calcularTotal(montosArray) {
  let total = 0;
  for (let i = 0; i < montosArray.length; i++) {
    total += montosArray[i];
  }
  return total;
}

function filtrarPorCategoria(montosArray, categoriasArray, categoriaBuscada) {
  const indices = [];
  for (let i = 0; i < categoriasArray.length; i++) {
    if (categoriasArray[i] === categoriaBuscada) {
      indices.push(i);
    }
  }

  if (indices.length === 0) {
    console.log("No hay gastos en la categoría: " + categoriaBuscada);
  } else {
    console.log("Gastos filtrados por categoría: " + categoriaBuscada);
    for (let i = 0; i < indices.length; i++) {
      const idx = indices[i];
      console.log((i + 1) + " - $" + montosArray[idx] + " | " + categoriasArray[idx]);
    }
  }
}

// Menú de opciones
let opcion;
while (opcion !== "5") {
  opcion = prompt(
    "Gestor de Gastos\n\n" +
    "1 - Agregar gasto\n" +
    "2 - Ver gastos\n" +
    "3 - Ver total gastado\n" +
    "4 - Filtrar por categoría\n" +
    "5 - Salir"
  );

  if (opcion === "1") {
    let monto = parseFloat(prompt("Ingrese el monto del gasto"));
    let categoria = prompt("Ingrese la categoría");

    if (!isNaN(monto) && categoria !== "") {
      agregarGasto(monto, categoria, montos, categorias);
    } else {
      alert("Datos inválidos");
    }

  } else if (opcion === "2") {
    mostrarGastos(montos, categorias);

  } else if (opcion === "3") {
    let total = calcularTotal(montos);
    alert("Total gastado: $" + total);

  } else if (opcion === "4") {
    let categoria = prompt("Ingrese la categoría a filtrar");
    filtrarPorCategoria(montos, categorias, categoria);

  } else if (opcion === "5") {
    alert("Gracias por usar el gestor de gastos");

  } else {
    alert("Opción incorrecta");
  }
}
