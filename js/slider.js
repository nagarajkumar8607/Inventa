
let images = [
  "./assets/home image-1247049925-612x612.jpg",
  "./assets/What-is-a-home-inventory.jpg",
  
  
];

let index = 0;


let slide = document.getElementById("slide");

function next() {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slide.src = images[index];
}

function prev() {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  slide.src = images[index];
}