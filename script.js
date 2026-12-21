
const cube = document.querySelector(".cube");

let x = -20;
let y = 30;

document.addEventListener("pointermove", (e) => {
  y = (e.clientX / innerWidth - 0.5) * 360;
  x = (e.clientY / innerHeight - 0.5) * -180;

  cube.style.transform =
    `rotateX(${x}deg) rotateY(${y}deg)`;
});


const card = document.querySelector(".photo-card");

document.addEventListener("pointermove", (e) => {
  const x = (e.clientX / innerWidth - 0.5) * 30;
  const y = (e.clientY / innerHeight - 0.5) * -30;

  card.style.transform =
    `rotateY(${x}deg) rotateX(${y}deg)`;
});

document.addEventListener("pointerleave", () => {
  card.style.transform = "rotateY(0deg) rotateX(0deg)";
});


const card = document.querySelector(".card");

function moveCard(x, y) {
  const rect = card.getBoundingClientRect();

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const rotateY = (x - centerX) / 12;
  const rotateX = (centerY - y) / 12;

  card.style.transform =
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

card.addEventListener("pointermove", (e) => {
  moveCard(e.clientX, e.clientY);
});

card.addEventListener("pointerleave", () => {
  card.style.transform = "rotateX(0deg) rotateY(0deg)";
});

