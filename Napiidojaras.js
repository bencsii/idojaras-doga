export default class Napiidojaras {
  constructor(nap, maxHomerseklet, minHomerseklet, idojaras) {
    this.nap = nap
    this.maxHomerseklet = maxHomerseklet
    this.minHomerseklet = minHomerseklet
    this.idojaras = idojaras
  }
  toString() {
    return `nap: ${this.nap} maxho: ${this.maxHomerseklet} minho: ${this.minHomerseklet} milyen: ${this.idojaras}`;
  }
}