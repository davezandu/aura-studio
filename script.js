const revealElements = document.querySelectorAll(".reveal");
const form = document.querySelector("#leadForm");
const feedback = document.querySelector("#formFeedback");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.classList.remove("success", "error");

  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const email = String(data.get("email") || "").trim();
  const tipo = String(data.get("tipo") || "").trim();
  const mensagem = String(data.get("mensagem") || "").trim();

  if (!nome || !email || !tipo || !mensagem) {
    feedback.textContent = "Preencha todos os campos obrigatórios para continuar.";
    feedback.classList.add("error");
    return;
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isValidEmail) {
    feedback.textContent = "Informe um email válido para receber o retorno.";
    feedback.classList.add("error");
    return;
  }

  feedback.textContent = "Solicitação recebida. Retornaremos em até 24 horas úteis.";
  feedback.classList.add("success");
  form.reset();
});
