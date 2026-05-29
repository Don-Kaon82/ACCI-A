const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const revealItems = document.querySelectorAll(".reveal");
const reportForm = document.querySelector("[data-report-form]");
const reportMessage = document.querySelector("[data-report-message]");
const cpfInput = document.querySelector("[data-cpf]");
const fileInput = document.querySelector("[data-file-input]");
const fileLabel = document.querySelector("[data-file-label]");
const donationOpenButtons = document.querySelectorAll("[data-donation-open]");
const donationModal = document.querySelector("[data-donation-modal]");
const donationCloseButtons = document.querySelectorAll("[data-donation-close]");
const reportTypeButtons = document.querySelectorAll("[data-report-type]");
const basicIdentityInputs = document.querySelectorAll("[data-basic-identity-input]");
const cpfField = document.querySelector("[data-cpf-field]");
const cpfInputField = document.querySelector("[data-cpf-input]");
const identityWarning = document.querySelector("[data-identity-warning]");
let lastFocusedElement = null;

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
}

function closeMenu() {
  menu?.classList.remove("is-open");
  menuToggle?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menu");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = !menu?.classList.contains("is-open");

  menu?.classList.toggle("is-open", isOpen);
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

menu?.addEventListener("click", (event) => {
  if (event.target.matches("a")) closeMenu();
});

function openDonationModal(event) {
  event.preventDefault();
  if (!donationModal) return;
  lastFocusedElement = document.activeElement;
  donationModal.hidden = false;
  document.body.classList.add("modal-open");
  donationModal.querySelector(".modal-close")?.focus();
}

function closeDonationModal() {
  if (!donationModal) return;
  donationModal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

donationOpenButtons.forEach((button) => {
  button.addEventListener("click", openDonationModal);
});

donationCloseButtons.forEach((button) => {
  button.addEventListener("click", closeDonationModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && donationModal && !donationModal.hidden) {
    closeDonationModal();
  }
});

function setReportType(type) {
  const isIdentified = type === "identified";

  reportTypeButtons.forEach((button) => {
    const isActive = button.dataset.reportType === type;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  basicIdentityInputs.forEach((input) => {
    input.required = true;
  });

  if (cpfField) cpfField.hidden = !isIdentified;
  if (cpfInputField) {
    cpfInputField.required = isIdentified;
    if (!isIdentified) cpfInputField.value = "";
  }

  if (identityWarning) identityWarning.hidden = !isIdentified;
}

reportTypeButtons.forEach((button) => {
  button.addEventListener("click", () => setReportType(button.dataset.reportType));
});

setReportType("anonymous");

window.addEventListener("scroll", updateHeader);
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

cpfInput?.addEventListener("input", () => {
  const digits = cpfInput.value.replace(/\D/g, "").slice(0, 11);
  const parts = [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 9),
    digits.slice(9, 11),
  ].filter(Boolean);

  cpfInput.value =
    parts.length > 3
      ? `${parts[0]}.${parts[1]}.${parts[2]}-${parts[3]}`
      : parts.join(".");
});

fileInput?.addEventListener("change", () => {
  const total = fileInput.files.length;

  if (!total) {
    fileLabel.textContent = "Nenhum arquivo selecionado";
    return;
  }

  fileLabel.textContent = total === 1 ? fileInput.files[0].name : `${total} arquivos selecionados`;
});

reportForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  reportMessage.textContent =
    "Denuncia registrada para demonstracao. Em um site real, estes dados seriam enviados com sigilo.";
  reportForm.reset();
  if (fileLabel) fileLabel.textContent = "Nenhum arquivo selecionado";
});
