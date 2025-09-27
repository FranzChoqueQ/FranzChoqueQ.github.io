document.querySelectorAll(".toggle").forEach(button => {
  button.addEventListener("click", () => {
    const demo = button.nextElementSibling;
    demo.classList.toggle("hidden");
    button.textContent = demo.classList.contains("hidden") ? "Ver Demo" : "Ocultar Demo";
  });
});
