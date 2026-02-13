import readline from "readline";
import Napiidojaras from "./Napiidojaras.js";
import fs from "fs";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//const d = new Date()
let nap;
let max;
let min;
let idojarasAdatok = []

export default function Maiidojaras(n) {
  if (n === 1) {
    rl.question("Adja meg a mai napot: ", (napok) => {
      parseInt(nap);
      nap = napok;
      Maiidojaras(2);
    });
  }

  if (n === 2) {
    rl.question("Adja meg a max homersekletet: ", (maximum) => {
      parseInt(max);
      max = maximum;
      Maiidojaras(3);
    });
  }

  if (n === 3) {
    rl.question("Adja meg a minimum homersekletet: ", (minimum) => {
      parseInt(min);
      min = minimum;
      Maiidojaras(4);
    });
  }

  if (n === 4) {
    rl.question("Adja meg milyen volt az ido: ", (idojaras) => {
      const ujido = new Napiidojaras(nap, max, min, idojaras);
      console.log(ujido);
      rl.close();
    });
  }
}

export function beolvas(fileName) {
  try {
    const data = fs.readFileSync(fileName, "utf8");

    idojarasAdatok.push(data)
    //idojarasAdatok.join(";") + "\n"
    console.log(data);
    
    return idojarasAdatok
    
  } catch (err) {
    console.error(err);
  }


}

//Maiidojaras(1);
//beolvas()
