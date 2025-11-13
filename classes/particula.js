class Particula {
  constructor(px, py) {
    this.posX = px;
    this.posY = py;

    this.tiempoVida = 80;
    this.tv = this.tiempoVida;
    this.estaMuerto = false;

    this.tamInicial = random(4, 10);
    this.tamFinal   = random(50, 130);

    const tonosMorado = [
      "#b300ff", // morado brillante
      "#d000ff", // morado fucsia
      "#8a2be2", // purple fuerte
      "#c671ff", // lavanda neón
      "#a000ff", // violeta intenso
      "#e3a7ff"  // lavanda pastel
    ];

    this.colorHex = random(tonosMorado);
  }

  actualizar() {
    this.tv--;
    if (this.tv <= 0) {
      this.estaMuerto = true;
    }
  }

  dibujar() {
    let vidaNorm = this.tv / this.tiempoVida;

    let diam = lerp(this.tamInicial, this.tamFinal, 1 - vidaNorm);
    let alpha = lerp(255, 0, 1 - vidaNorm);

    // convertir HEX+alpha → color p5
    let c  = color(this.colorHex + hex(int(alpha),2));
    let c2 = color(this.colorHex + hex(int(alpha * 0.4),2));

    noStroke();
    fill(c2);
    circle(this.posX, this.posY, diam * 1.9);

    stroke(c);
    strokeWeight(1.5);
    noFill();
    circle(this.posX, this.posY, diam * 1.2);

    noStroke();
    fill(c);
    circle(this.posX, this.posY, diam * 0.7);
  }
}

