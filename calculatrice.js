//Mini-Projet : Calculatrice en console  :
const prompt = require("prompt-sync")();

let calc = "on";
let historique = [];

while (calc === "on") {
  let a = Number(prompt("entrez un nombre :"));
  let op = prompt("entrez une operation: ");
  let b;

  if (op != "!" && op != "sqrt") {
    b = Number(prompt("entrez un autre  :"));
  }

  function Addition(a, b) {
    let s = a + b;
    historique.push("Addition de :" + a + " et " + b + "  est  : " + s);
    return s;
  }

  function Soustraction(a, b) {
    let m = a - b;
    historique.push("Soustraction de : " + a + "et  " + b + "est  :" + m);
    return m;
  }

  function Multiplication(a, b) {
    let p = a * b;
    historique.push("le produit de  :" + a + "et" + b + "est  :" + p);
    return p;
  }

  function Division(a, b) {
    if (b == 0) {
      console.log("ne divser pas par Zero");
    }
    let di = a / b;
    historique.push(a + "diviser par  :  " + b + "est  :" + di);

    return di;
  }

  function Puissance(a, b) {
    let pu = a ** b;
    historique.push("la Puissance  :" + a + "et" + b + "est :" + pu);
    return pu;
  }

  function Racinecarrée(a) {
    let r = Math.sqrt(a);
    historique.push("le racine carres de  : " + a + "est :" + r);
    return r;
  }

  function Factorielle(a) {
    let f;
    if (a == 0) {
      f = 1;
      historique.push("le factoriel de   :" + a + "est :" + f);
      return f;
    } else if (a < 0) {
      return "entrez un nombre positif !!!";
    }
    let p = 1;
    for (let i = 1; i <= a; i++) {
      p = p * i;
    }
    historique.push("le factoriel de   : " + a + "est : " + p);
    return p;
  }

  function operations(a, b, op) {
    switch (op) {
      case "+":
        console.log(Addition(a, b));

        break;

      case "-":
        console.log(Soustraction(a, b));
        break;
      case "x":
        console.log(Multiplication(a, b));
        break;
      case "/":
        console.log(Division(a, b));
        break;
      case "pow":
        console.log(Puissance(a, b));
        break;
      case "!":
        console.log(Factorielle(a));
        break;

      case "sqrt":
        console.log(Racinecarrée(a));
        break;

      default:
        console.log("le caractere de operation n'est pas valide");
    }
  }
  function affichHisto(historique) {
    for (let i = 0; i < historique.length; i++) {
      console.log(historique[i]);
    }
  }
  operations(a, b, op);
  affichHisto(historique);
}
