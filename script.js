
console.log("Welcome to MJH Website!");


const title = document.querySelector("h1");

title.addEventListener("mousemove", (e) => {
  const x = (e.offsetX / title.offsetWidth - 0.5) * 15;
  const y = (e.offsetY / title.offsetHeight - 0.5) * 15;

  title.style.transform =
    `perspective(500px) rotateY(${x}deg) rotateX(${-y}deg)`;
});

title.addEventListener("mouseleave", () => {
  title.style.transform = "none";
});

console.log("MJH 3D Effects Activated!");

