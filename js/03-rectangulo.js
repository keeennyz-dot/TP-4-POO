const rectangulo = {
  ancho: 0,
  alto: 0,

  modificar: function (alto, ancho) {
    this.alto = alto;
    this.ancho = ancho;
  },

  mostrar: function () {
    alert("Alto: " + this.alto + " Ancho: " + this.ancho);
  },
  calcularArea: function () {
    return this.alto + this.ancho;
  },
  calcularPerimetro: function () {
    return this.alto * 2 + this.ancho * 2;
  },
};

let alto = parseFloat(prompt("Ingrese el alto del rectángulo:"));
let ancho = parseFloat(prompt("Ingrese el ancho del rectángulo:"));

rectangulo.modificar(alto, ancho);

rectangulo.mostrar();

alert("Área: " + rectangulo.calcularArea());
alert("Perímetro: " + rectangulo.calcularPerimetro());
