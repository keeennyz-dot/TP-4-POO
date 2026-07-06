const producto1 = {
  codigo: 1 ,
  nombre: "Mouse ",
  precio: 25000 ,

  imprimeDatos: function () {
    alert(
      "Código: " +
        this.codigo +
        "Nombre: " +
        this.nombre +
        "Precio: $" +
        this.precio,
    );
  },
};
const producto2 = {
  codigo: 2 ,
  nombre: "Teclado ",
  precio: 40000 ,

  imprimeDatos: function () {
    alert(
      "Código: " +
        this.codigo +
        "Nombre: " +
        this.nombre +
        "Precio: $" +
        this.precio,
    );
  },
};
const producto3 = {
  codigo: 3 ,
  nombre: "Monitor" ,
  precio: 100000 ,

  imprimeDatos: function () {
    alert(
      "Código: " +
        this.codigo +
        "Nombre: " +
        this.nombre +
        "Precio: $" +
        this.precio,
    );
  },
};
const productos = [producto1, producto2, producto3];

for (let i = 0; i < productos.length; i++) {
  productos[i].imprimeDatos();
}
