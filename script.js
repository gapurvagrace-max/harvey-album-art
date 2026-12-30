
const flowers = document.querySelectorAll(".flower");

flowers.forEach((flower, index) => {
  flower.addEventListener("click", () => {
    flower.style.color = "#f0d9c0";
    flower.style.transform = "scale(1.3) rotate(25deg)";

    setTimeout(() => {
      flower.style.transform = "";
      flower.style.color = "";
    }, 700);
  });
});

// Gentle background movement
document.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 5;
  const y = (event.clientY / window.innerHeight - 0.5) * 5;

  document.querySelector(".flower-scene").style.transform =
    `translate(${x}px, ${y}px)`;
});

