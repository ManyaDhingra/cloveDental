const track = document.querySelector(".stats-track");
const consultationForm = document.querySelector("#consultation-form");
const appointmentForm = document.querySelector("#appointment-form");
const faqItems = document.querySelectorAll(".faq-item");
const whyItems = document.querySelectorAll(".why-item");

if (track) {
  track.addEventListener("mouseenter", () => {
    track.style.animationPlayState = "paused";
  });

  track.addEventListener("mouseleave", () => {
    track.style.animationPlayState = "running";
  });
}

const handleFormSubmit = (form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const consent = formData.get("consent");
    if (!consent) {
      alert("Please agree to the terms before submitting.");
      return;
    }

    alert("Thank you! Your consultation request is submitted.");
    form.reset();
  });
};

if (consultationForm) {
  handleFormSubmit(consultationForm);
}

if (appointmentForm) {
  handleFormSubmit(appointmentForm);
}

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  button.addEventListener("click", () => {
    item.classList.toggle("active");
    const span = button.querySelector("span");
    span.textContent = item.classList.contains("active") ? "-" : "+";
  });
});

whyItems.forEach((item) => {
  const button = item.querySelector(".why-question");
  button.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
