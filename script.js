// Atlética Fúria XV de Março · site desenvolvido por Lucas Costa
document.documentElement.classList.add("js");

const header = document.querySelector(".header");
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("menu");

// Cabeçalho com fundo depois de rolar
const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 30);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menu no celular
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Elementos aparecem ao rolar
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("is-in"));
}

// Ano atual no rodapé
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

// Formulário de contato: monta o e-mail e abre o aplicativo de e-mail
const form = document.getElementById("form-contato");
if (form) {
  const note = form.querySelector(".form__note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const valid = f.value.trim() !== "" && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });
    if (!ok) {
      note.textContent = "Preencha nome, e-mail válido e mensagem.";
      note.classList.add("is-error");
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const corpo = `${d.mensagem}\n\n${d.nome}\n${d.email}`;
    window.location.href = `mailto:aaae.furia@gmail.com?subject=${encodeURIComponent("[Site] " + d.assunto)}&body=${encodeURIComponent(corpo)}`;
    note.textContent = "Abrindo seu aplicativo de e-mail com a mensagem pronta.";
    note.classList.remove("is-error");
  });
}
