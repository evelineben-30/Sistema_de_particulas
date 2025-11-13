let particulas = [];
const NP = 250;

let ultimoX;
let ultimoY;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);

  ultimoX = mouseX;
  ultimoY = mouseY;
}

function draw() {
  background(0, 40);

  if (movedX !== 0 || movedY !== 0) {
    ultimoX = mouseX; 
    ultimoY = mouseY;
  }
  particulas.push(new Particula(ultimoX, ultimoY));

  while (particulas.length > NP) {
    particulas.splice(0, 1);
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    particulas[i].actualizar();
    if (particulas[i].estaMuerto) particulas.splice(i, 1);
  }

  stroke(255, 40);
  strokeWeight(0.7);
  noFill();
  beginShape();
  for (let p of particulas) vertex(p.posX, p.posY);
  endShape();

  for (let p of particulas) {
    p.dibujar();
  }
}
