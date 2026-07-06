const agenda = {
  contactos: [],
  tamaño: 10,

  añadirContacto: function (nombre, telefono) {
    if (this.contactos.length >= this.tamaño) {
      alert("La agenda está llena.");
      return;
    }

    if (this.existeContacto(nombre)) {
      alert("El contacto ya existe.");
      return;
    }

    this.contactos.push({
      nombre: nombre,
      telefono: telefono,
    });

    alert("Contacto agregado.");
  },

  existeContacto: function (nombre) {
    for (let i = 0; i < this.contactos.length; i++) {
      if (this.contactos[i].nombre === nombre) {
        return true;
      }
    }
    return false;
  },

  listarContactos: function () {
    if (this.contactos.length === 0) {
      alert("La agenda está vacía.");
      return;
    }

    let lista = "";

    for (let i = 0; i < this.contactos.length; i++) {
      lista +=
        this.contactos[i].nombre + " - " + this.contactos[i].telefono + "\n";
    }

    alert(lista);
  },

  buscarContacto: function (nombre) {
    for (let i = 0; i < this.contactos.length; i++) {
      if (this.contactos[i].nombre === nombre) {
        alert("Teléfono: " + this.contactos[i].telefono);
        return;
      }
    }

    alert("Contacto no encontrado.");
  },

  eliminarContacto: function (nombre) {
    for (let i = 0; i < this.contactos.length; i++) {
      if (this.contactos[i].nombre === nombre) {
        this.contactos.splice(i, 1);
        alert("Contacto eliminado.");
        return;
      }
    }

    alert("El contacto no existe.");
  },

  agendaLlena: function () {
    if (this.contactos.length === this.tamaño) {
      alert("La agenda está llena.");
    } else {
      alert("La agenda no está llena.");
    }
  },

  huecosLibres: function () {
    alert(
      "Quedan " + (this.tamaño - this.contactos.length) + " lugares libres.",
    );
  },
};

let opcion;

do {
  opcion = prompt(
    "AGENDA\n\n" +
      "1- Añadir contacto\n" +
      "2- Existe contacto\n" +
      "3- Listar contactos\n" +
      "4- Buscar contacto\n" +
      "5- Eliminar contacto\n" +
      "6- Agenda llena\n" +
      "7- Huecos libres\n" +
      "0- Salir",
  );

  switch (opcion) {
    case "1":
      let nombre = prompt("Nombre:");
      let telefono = prompt("Teléfono:");
      agenda.añadirContacto(nombre, telefono);
      break;

    case "2":
      nombre = prompt("Nombre:");
      if (agenda.existeContacto(nombre)) {
        alert("El contacto existe.");
      } else {
        alert("El contacto no existe.");
      }
      break;

    case "3":
      agenda.listarContactos();
      break;

    case "4":
      nombre = prompt("Nombre:");
      agenda.buscarContacto(nombre);
      break;

    case "5":
      nombre = prompt("Nombre:");
      agenda.eliminarContacto(nombre);
      break;

    case "6":
      agenda.agendaLlena();
      break;

    case "7":
      agenda.huecosLibres();
      break;

    case "0":
      alert("Hasta luego.");
      break;

    default:
      alert("Opción incorrecta.");
  }
} while (opcion != "0");
