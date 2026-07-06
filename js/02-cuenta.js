const cuenta = {
  titular: "Alex ",
  saldo: 0,

  ingresar: function (saldo) {
    this.saldo = this.saldo + saldo;
    alert("Se ingresaron: $" + saldo);
  },
  extraer: function (saldo) {
    this.saldo = this.saldo - saldo;
    alert("Se extrajeron: $" + saldo);
  },
  informar: function () {
    return "Titular: " + this.titular + "Saldo: $" + this.saldo;
  },
};

alert(cuenta.informar());

let ingreso = parseFloat(prompt("¿Cuánto dinero desea ingresar?"));
cuenta.ingresar(ingreso);

alert(cuenta.informar());

let extraccion = parseFloat(prompt("¿Cuánto dinero desea extraer?"));
cuenta.extraer(extraccion);

alert(cuenta.informar());
