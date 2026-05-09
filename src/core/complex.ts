// src/core/complex.ts
export class Complex {
  constructor(public re: number, public im: number) {}

  static zero() { return new Complex(0, 0); }
  static one() { return new Complex(1, 0); }
  static i() { return new Complex(0, 1); }

  add(other: Complex) { return new Complex(this.re + other.re, this.im + other.im); }
  sub(other: Complex) { return new Complex(this.re - other.re, this.im - other.im); }

  mul(other: Complex) {
    return new Complex(
      this.re * other.re - this.im * other.im,
      this.re * other.im + this.im * other.re
    );
  }

  div(other: Complex) {
    const denom = other.re ** 2 + other.im ** 2;
    if (denom < 1e-12) throw new Error("División por cero en números complejos");
    return new Complex(
      (this.re * other.re + this.im * other.im) / denom,
      (this.im * other.re - this.re * other.im) / denom
    );
  }

  conjugate() { return new Complex(this.re, -this.im); }
  mod() { return Math.sqrt(this.re ** 2 + this.im ** 2); }
  arg() { return Math.atan2(this.im, this.re); } // radianes [-π, π]

  toPolar() { return { r: this.mod(), θ: this.arg() }; }
  toExponential() {
    const { r, θ } = this.toPolar();
    return `${r.toFixed(4)}·e^(i·${(θ * 180 / Math.PI).toFixed(2)}°)`;
  }

  toString() {
    const imStr = this.im === 0 ? "" : this.im === 1 ? "i" : this.im === -1 ? "-i" : `${this.im}i`;
    return this.re === 0 ? imStr || "0" : `${this.re} ${this.im >= 0 ? "+" : "-"} ${Math.abs(this.im)}i`;
  }
}