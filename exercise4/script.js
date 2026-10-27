console.log("Hellow World, I'm script.js");

const books = [
 {title: 1984, author: "George Orwell"},
 {title: "In Search of Lost Time", author: "Marcel Proust"},
 {title: "Don Quixote", author: "Miguel de Cervantes"},
 {title: "Moby Dick", author: "Herman Melville"}
]

function filterOrwell(b){
    const result = b.filter(book => book.author !== "George Orwell");
    console.log(result);
}

filterOrwell(books);

function changeTextColor(){
    document.getElementById("content").style.color = "blue";
}

function updateContent(){
    const content = document.getElementById("content");

    if(content.innerHTML === "Hello World"){
        content.innerHTML = "Bye-Bye World";
    }else{
        content.innerHTML = "Hello World";
    }
}

// let p1;

// function setup() {
//   createCanvas(500, 500);
//   p1 = new Particle(300, 300);
// }

// function draw() {
//   background(0);
//   p1.update();
//   p1.show();
// }

let p1, p2, p3, p4;

function setup() {
  createCanvas(500, 500);
  p1 = new Particle(300, 300);
  p2 = new Box(300, 300);
  p3 = new Triangle(200, 200);
  p4 = new Rectangle(100, 100);
}

function draw() {
  background(0);
  p1.update();
  p1.show();
  p2.update();
  p2.show();
  p3.update();
  p3.show();
  p4.update();
  p4.show();
}