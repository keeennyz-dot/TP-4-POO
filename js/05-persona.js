const persona = {
  nombre: "Gabriel ",
  edad: "17 ",
  dni: "49344558 ",
  sexo: "H ",
  peso: "49 ",
  altura: "1,66 ",
  anioNacimiento: "2009",

  mostrarGeneracion: function () {
    if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
      alert(
        "Pertenece a la Generación Z. Rasgo característico: uso intensivo de la tecnología.",
      );
    } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
      alert(
        "Pertenece a la Generación Y (Millennials). Rasgo característico: inicio de la era digital.",
      );
    } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
      alert(
        "Pertenece a la Generación X. Rasgo característico: adaptación a los cambios tecnológicos.",
      );
    } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
      alert(
        "Pertenece a la Generación Baby Boom. Rasgo característico: ambición.",
      );
    } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
      alert(
        "Pertenece a la Silent Generation. Rasgo característico: austeridad.",
      );
    } else {
      alert("Generación no definida.");
    }
  },

  mostrarDatos: function () {
    return (
      "Nombre: " +
      this.nombre +
      "\nEdad: " +
      this.edad +
      "\nDNI: " +
      this.dni +
      "\nSexo: " +
      this.sexo +
      "\nPeso: " +
      this.peso +
      " kg" +
      "\nAltura: " +
      this.altura +
      " m" +
      "\nAño de nacimiento: " +
      this.anioNacimiento
    );
  },
};

alert(persona.mostrarDatos());

persona.mostrarGeneracion();
