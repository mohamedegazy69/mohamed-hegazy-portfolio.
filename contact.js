(() => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const notice = document.getElementById("contactNotice");
  const errorBox = document.getElementById("contactError");
  const submitBtn = form.querySelector("button[type='submit']");

  const show = (node, text = "") => {
    if (!node) return;
    node.textContent = text;
    node.classList.add("is-visible");
  };

  const hide = (node) => {
    if (!node) return;
    node.classList.remove("is-visible");
    node.textContent = "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hide(notice);
    hide(errorBox);

    const name = String(form.elements.name?.value || "").trim();
    const email = String(form.elements.email?.value || "").trim();
    const message = String(form.elements.message?.value || "").trim();

    if (!name || !email || !message) {
      show(errorBox, "Please complete name, email, and message before sending.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      show(errorBox, "Please enter a valid email address.");
      return;
    }

    if (message.length < 12) {
      show(errorBox, "Message is too short. Please add more details.");
      return;
    }

    const destination = "mohamed@example.com";
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}\n`
    );

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Preparing...";
    }

    show(notice, "Your email app is opening with your message draft.");
    window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    }, 400);
  });
})();
