// code and inspiration from:
// https://youtu.be/MfxBfRD0FVU

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 0;               // shape width/height, used for edge checks
    this.h = 0;
    this.vx = random(2, 4);   // horizontal speed
    this.vy = random(2, 4);   // vertical speed
  }

  // straight-line bouncing
  update() {
    this.x += this.vx;
    this.y += this.vy;

    // reverse direction when hitting an edge
    if (this.x < 0 || this.x + this.w > width) this.vx *= -1;
    if (this.y < 0 || this.y + this.h > height) this.vy *= -1;
  }

  // render the element on the screen
  show() {
    stroke(255);
    strokeWeight(25);
    point(this.x, this.y);
  }
}

class Box extends Particle {
  constructor(x, y) {
    super(x, y);
    this.bright = random(255);
    this.r = 10;
  }

  update() {
    super.update();
    this.r += random(-8, 8);

     // keep edge checks in sync with the changing size
    this.w = this.r; 
    this.h = this.r;
  }

  show() {
    strokeWeight(1);
    stroke(255);
    fill(this.bright);
    square(this.x, this.y, this.r);
  }
}

class Triangle extends Particle{
    constructor(x,y){
        super(x,y);
        this.size = 30;
        this.w = this.size * 2;
        this.h = this.size * 2;
        this.angle = 0;
        this.color =[random(255), random(255), random(255)]
    }

    update() {
        super.update();
        this.angle += 0.10;

    }

    show() {
        // push & pop keep the translate/rotate from affecting other shapes
        push();
        // x/y is the top-left corner, so move to the center before spinning
        translate(this.x + this.size, this.y + this.size);
        rotate(this.angle);
        strokeWeight(1);
        stroke(255);
        fill(this.color);
        const s = this.size;
        triangle(0,-s,-s,s,s,s);
        pop();
    }

    
}

class Rectangle extends Particle {
  constructor(x, y) {
    super(x, y);
    this.w = 60;
    this.h = 30;
    this.color = [random(255), random(255), random(255)];
  }

  show() {
    strokeWeight(1);
    stroke(255);
    fill(this.color);
    rect(this.x, this.y, this.w, this.h);
  }
}


