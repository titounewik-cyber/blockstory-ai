
document.addEventListener("DOMContentLoaded", () => {
  const promptInput = document.querySelector("#promptInput");
  const generateButton = document.querySelector("#generateButton");

  let creationMode = "direct";

  // Choix du mode de création
  document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      creationMode = button.dataset.mode;

      document.querySelectorAll("[data-mode]").forEach(item => {
        item.classList.toggle("active", item === button);
      });
    });
  });

  // Zone de résultat
  let output = document.querySelector("#storyOutput");

  if (!output) {
    output = document.createElement("section");
    output.id = "storyOutput";
    output.style.cssText =
      "margin-top:25px;padding:20px;border-radius:15px;background:#171923;color:white;";
    (document.querySelector("main") || document.body).appendChild(output);
  }

  // Création du scénario
  function generateStory() {
    const idea = promptInput?.value.trim();

    if (!idea) {
      alert("Décris ton idée d'histoire Roblox !");
      return;
    }

    generateButton.disabled = true;
    generateButton.textContent = "Création en cours...";

    const title = "Le mystère de " + idea.substring(0, 35);

    const scenes = [
      {
        name: "SCÈNE 1 — L'INTRODUCTION",
        description:
          "Le héros découvre un monde Roblox mystérieux. Tout semble normal, mais un détail attire son attention.",
        dialogue:
          "Héros : « Je sens que quelque chose ne tourne pas rond ici... »"
      },
      {
        name: "SCÈNE 2 — LE PROBLÈME",
        description:
          "Un événement inattendu vient bouleverser la situation. Le héros comprend qu'il doit agir rapidement.",
        dialogue:
          "Héros : « Je dois découvrir ce qui se passe ! »"
      },
      {
        name: "SCÈNE 3 — LA DÉCOUVERTE",
        description:
          "En explorant les environs, le héros trouve un indice qui change complètement sa compréhension de la situation.",
        dialogue:
          "Héros : « Attends... Tout était sous mes yeux depuis le début ! »"
      },
      {
        name: "SCÈNE 4 — LE CLIMAX",
        description:
          "La tension monte. Le héros doit prendre une décision importante pour résoudre le mystère.",
        dialogue:
          "Héros : « C'est maintenant que tout se joue ! »"
      },
      {
        name: "SCÈNE 5 — LE DÉNOUEMENT",
        description:
          "Le mystère est enfin révélé. Mais un dernier détail laisse présager une nouvelle aventure.",
        dialogue:
          "Héros : « Ce n'est que le début... »"
      }
    ];

    output.innerHTML = `
      <h2>${escapeHTML(title)}</h2>
      <p><strong>Idée originale :</strong> ${escapeHTML(idea)}</p>
      <p><strong>Univers :</strong> Roblox cinématographique</p>
      <p><strong>Mode :</strong> ${creationMode === "assistant" ? "Assistant guidé" : "Création directe"}</p>
      <hr>
      ${scenes.map(scene => `
        <article style="margin:20px 0;padding:15px;background:#222633;border-radius:12px;">
          <h3>${scene.name}</h3>
          <p>${scene.description}</p>
          <p><em>${scene.dialogue}</em></p>
        </article>
      `).join("")}
      <button id="copyStory" type="button">Copier mon scénario</button>
    `;

    document.querySelector("#copyStory").addEventListener("click", async () => {
      const text = title + "\n\n" + idea + "\n\n" +
        scenes.map(scene =>
          scene.name + "\n" + scene.description + "\n" + scene.dialogue
        ).join("\n\n");

      try {
        await navigator.clipboard.writeText(text);
        alert("Scénario copié !");
      } catch {
        alert("La copie automatique n'est pas disponible.");
      }
    });

    generateButton.disabled = false;
    generateButton.textContent = "Générer mon histoire";
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  generateButton?.addEventListener("click", generateStory);
});
