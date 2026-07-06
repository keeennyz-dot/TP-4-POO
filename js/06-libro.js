const libro1 = {
  isbn: "978-8411003551 ",
  titulo: "Si esto es un hombre ",
  autor: "Primo Levi ",
  paginas: "224 ",

  mostrarLibro: function () {
    alert(
      "El libro " +
        this.titulo +
        " con ISBN " +
        this.isbn +
        " creado por el autor " +
        this.autor +
        " tiene " +
        this.paginas +
        " páginas. ",
    );
  },
};
const libro2 = {
  isbn: "978-950-49-7212-9 ",
  titulo: "En Auschwitz no había Prozac ",
  autor: "Edith Eger ",
  paginas: "225 ",

  mostrarLibro: function () {
    alert(
      "El libro " +
        this.titulo +
        " con ISBN " +
        this.isbn +
        " creado por el autor " +
        this.autor +
        " tiene " +
        this.paginas +
        " páginas. ",
    );
  },
};

libro1.mostrarLibro();
libro2.mostrarLibro();

if (libro1.paginas > libro2.paginas) {
  alert("El libro con más páginas es: " + libro1.titulo);
} else if (libro2.paginas > libro1.paginas) {
  alert("El libro con más páginas es: " + libro2.titulo);
} else {
  alert("Ambos libros tienen la misma cantidad de páginas.");
}
