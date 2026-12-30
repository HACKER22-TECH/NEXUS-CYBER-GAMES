const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const dialog = document.querySelector("#auth-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const authForm = document.querySelector("#auth-form");

document.querySelector("#year").textContent = new Date().getFullYear();

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function openAuth(mode) {
  const isRegister = mode === "register";
  dialogTitle.textContent = isRegister ? "CRIAR CONTA" : "ENTRAR";
  dialogDescription.textContent = isRegister
    ? "Prepare-se para fazer parte do universo NEXUS."
    : "Acesse sua conta para continuar sua jornada.";
  dialog.showModal();
}

document.querySelectorAll("[data-open-login]").forEach(button => {
  button.addEventListener("click", () => openAuth("login"));
});
document.querySelectorAll("[data-open-register]").forEach(button => {
  button.addEventListener("click", () => openAuth("register"));
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

authForm.addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#form-note").textContent =
    "Interface pronta. Para criar contas e autenticar usuários de verdade, falta conectar o Supabase.";
});