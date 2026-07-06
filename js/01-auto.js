const auto = {
  color: "Rojo",
  marca: "Ferrari",
  modelo: "F40",

  encender: function () {
    this.encendido = true;
    alert("Auto encendido.");
  },
  apagar: function () {
    this.apagado = true;
    alert("Auto apagado.");
  },
};

console.log("Características del vehículo:");
console.log("Marca: " + auto.marca);
console.log("Modelo: " + auto.modelo);
console.log("Color: " + auto.color);

let opcion = parseInt(prompt("¿Qué desea hacer? 1 - Encender o 2 - Apagar"))
if (opcion === 1) {
    auto.encender();
} else if (opcion === 2) {
    auto.apagar();
} else {
    alert("Opción no válida.");
}
console.log("Estado actual del vehículo:");
console.log("Encendido: " + auto.encendido);
