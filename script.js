// Ustaw prawdziwy adres firmy przed publikacją strony.
// Przykład: const businessEmail = "kontakt@nazwafirmy.pl";
const businessEmail = "UZUPELNIJ_ADRES_EMAIL";

// Automatycznie aktualizuje rok w stopce.
const yearElement = document.querySelector("#currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Formularz demonstracyjny: po wpisaniu prawdziwego e-maila otwiera program pocztowy.
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    if (!businessEmail || businessEmail === "UZUPELNIJ_ADRES_EMAIL") {
      formStatus.textContent = "To wersja demonstracyjna. Uzupełnij businessEmail w pliku script.js, aby formularz przygotowywał wiadomość e-mail.";
      formStatus.classList.add("text-warning");
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Zapytanie ze strony — ${service}`);
    const body = encodeURIComponent(
      `Imię: ${name}\nTelefon: ${phone}\nUsługa: ${service}\n\nWiadomość:\n${message}`
    );

    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Przygotowano wiadomość w domyślnym programie pocztowym. Wyślij ją, aby przekazać zapytanie.";
    formStatus.classList.remove("text-warning");
  });
}

// Na telefonie kliknięcie linku menu zamyka rozwiniętą nawigację.
document.querySelectorAll("#mainNav .nav-link, #mainNav .btn").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.querySelector("#mainNav");
    if (nav && nav.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});
