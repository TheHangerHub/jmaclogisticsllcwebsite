import "./style.css";

const nav = document.querySelector(".nav");

const onScroll = () => {
  if (!nav) return;
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});

const revealTargets = document.querySelectorAll(
  ".section > .label, .section__intro, .card, .step, .interest, .writing-card, .faq__item, .about, .footer__panel"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (typeof gtag !== "function") return;
    gtag("event", "contact_click", {
      method: "mailto",
      link_text: link.textContent.trim(),
    });
  });
});

// Contact form: post to Formspree without leaving the page; fall back to a normal submit.
const form = document.querySelector("#contactForm");
if (form && "fetch" in window) {
  const status = form.querySelector(".form__status");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.classList.remove("is-error");
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      status.textContent = "Thanks. We'll reply within one business day.";
      if (typeof gtag === "function") gtag("event", "generate_lead", { method: "contact_form" });
    } catch {
      status.classList.add("is-error");
      status.textContent = "That didn't send. Please email john@jmaclogisticsllc.org instead.";
    }
  });
}

document.querySelectorAll("[data-print]").forEach((button) => {
  button.addEventListener("click", () => window.print());
});
