document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("[data-lang]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;
      document.documentElement.lang = language;
      localStorage.setItem("blockstory-language", language);

      document.querySelectorAll("[data-language]").forEach(element => {
        element.hidden = element.dataset.language !== language;
      });
    });
  });

  const savedLanguage = localStorage.getItem("blockstory-language");
  if (savedLanguage) {
    document.documentElement.lang = savedLanguage;
  }

  const loginButtons = document.querySelectorAll("[data-open-login]");
  const closeButtons = document.querySelectorAll("[data-close-login]");

  loginButtons.forEach(button => {
    button.addEventListener("click", () => {
      document.querySelector("#loginModal")?.removeAttribute("hidden");
    });
  });

  closeButtons.forEach(button => {
    button.addEventListener("click", () => {
      document.querySelector("#loginModal")?.setAttribute("hidden", "");
    });
  });

  const generateButton = document.querySelector("#generateButton");

  generateButton?.addEventListener("click", () => {
    const prompt = document.querySelector("#promptInput")?.value.trim();

    if (!prompt) {
      alert("Décris ton idée avant de continuer !");
      return;
    }

    alert("Ton projet BLOCKSTORY est prêt à être préparé !");
  });
});
