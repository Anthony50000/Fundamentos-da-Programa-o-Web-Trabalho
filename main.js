// Script para validação simples do formulário
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
    form.reset();
});
});
