
document.addEventListener("DOMContentLoaded", () => {
  const promptInput = document.querySelector("#promptInput");
  const generateButton = document.querySelector("#generateButton");

  let mode = "direct";

  const characters = [];

  const genres = [
    "Aventure",
    "Horreur",
    "Action",
    "Survie",
    "Mystère",
    "Humour"
  ];

  const endings = [
    "Heureuse",
    "Triste",
    "Surprenante",
    "Cliffhanger"
  ];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  // Interface du générateur
  let panel = document.querySelector("#blockstoryStudio");

  if (!panel) {
    panel = document.createElement("section");
    panel.id = "blockstoryStudio";

    panel.style.cssText = `
      background:#11131d;
      color:white;
      padding:20px;
      border-radius:18px;
      margin:20px 0;
      border:1px solid #34364a;
    `;

    const target = document.querySelector("main") || document.body;
    target.appendChild(panel);
  }

  panel.innerHTML = `
    <h2>🎬 BLOCKSTORY STUDIO</h2>
    <p>Construis ton prochain film Roblox.</p>

    <hr>

    <h3>🎭 Personnages</h3>

    <input id="characterName"
      placeholder="Nom du personnage"
      maxlength="40"
      style="width:100%;padding:12px;margin:6px 0;">

    <input id="characterRole"
      placeholder="Rôle : héros, méchant, ami..."
      maxlength="60"
      style="width:100%;padding:12px;margin:6px 0;">

    <input id="characterPersonality"
      placeholder="Personnalité du personnage"
      maxlength="100"
      style="width:100%;padding:12px;margin:6px 0;">

    <button id="addCharacter" type="button">
      + Ajouter un personnage
    </button>

    <div id="characterList"></div>

    <hr>

    <h3>🌍 Univers de l'histoire</h3>

    <select id="storyGenre" style="width:100%;padding:12px;">
      ${genres.map(g => `<option>${g}</option>`).join("")}
    </select>

    <h3>⏱️ Durée</h3>

    <select id="storyDuration" style="width:100%;padding:12px;">
      <option value="1">1 minute</option>
      <option value="3" selected>3 minutes</option>
      <option value="5">5 minutes</option>
      <option value="10">10 minutes</option>
    </select>

    <h3>🎞️ Type de fin</h3>

    <select id="storyEnding" style="width:100%;padding:12px;">
      ${endings.map(e => `<option>${e}</option>`).join("")}
    </select>

    <h3>💡 Ton idée</h3>

    <textarea id="storyIdea"
      placeholder="Décris ton histoire Roblox..."
      maxlength="2000"
      style="width:100%;min-height:110px;padding:12px;box-sizing:border-box;"></textarea>

    <div style="margin-top:15px;">
      <button id="createStory" type="button"
        style="padding:14px;width:100%;background:#7655ed;color:white;border:0;border-radius:10px;font-weight:bold;">
        ✨ CRÉER MON HISTOIRE
      </button>
    </div>

    <div id="storyResult" style="margin-top:20px;"></div>
  `;

  // Ajouter un personnage
  document.querySelector("#addCharacter").addEventListener("click", () => {
    const name = document.querySelector("#characterName").value.trim();
    const role = document.querySelector("#characterRole").value.trim();
    const personality = document.querySelector("#characterPersonality").value.trim();

    if (!name || !role) {
      alert("Indique au minimum le nom et le rôle !");
      return;
    }

    if (characters.length >= 8) {
      alert("Maximum 8 personnages.");
      return;
    }

    characters.push({
      name,
      role,
      personality: personality || "À définir"
    });

    document.querySelector("#characterName").value = "";
    document.querySelector("#characterRole").value = "";
    document.querySelector("#characterPersonality").value = "";

    updateCharacters();
  });

  function updateCharacters() {
    const list = document.querySelector("#characterList");

    list.innerHTML = characters.map((c, i) => `
      <div style="background:#22263a;padding:10px;margin:8px 0;border-radius:8px;">
        <strong>${escapeHTML(c.name)}</strong>
        <p>${escapeHTML(c.role)} — ${escapeHTML(c.personality)}</p>
        <button data-remove="${i}" type="button">Supprimer</button>
      </div>
    `).join("");

    list.querySelectorAll("[data-remove]").forEach(button => {
      button.addEventListener("click", () => {
        characters.splice(Number(button.dataset.remove), 1);
        updateCharacters();
      });
    });
  }

  // Construction du scénario
  document.querySelector("#createStory").addEventListener("click", () => {
    const idea = document.querySelector("#storyIdea").value.trim();
    const genre = document.querySelector("#storyGenre").value;
    const duration = document.querySelector("#storyDuration").value;
    const ending = document.querySelector("#storyEnding").value;

    if (!idea) {
      alert("Décris ton idée avant de commencer !");
      return;
    }

    const names = characters.length
      ? characters.map(c => c.name)
      : ["Le héros", "Son ami", "Le mystérieux inconnu"];

    const roles = characters.length
      ? characters.map(c => `${c.name} : ${c.role}, ${c.personality}`)
      : ["Personnages à définir"];

    const sceneCount = Math.max(3, Math.min(8, Number(duration)));

    const sceneTitles = [
      "Le commencement",
      "La découverte",
      "Le premier obstacle",
      "Le danger approche",
      "La révélation",
      "Le moment décisif",
      "La confrontation",
      "Le dénouement"
    ];

    const scenes = sceneTitles.slice(0, sceneCount);

    const descriptions = [
      "Le personnage principal découvre une situation inhabituelle.",
      "Un événement mystérieux vient bouleverser son quotidien.",
      "Les personnages cherchent une solution, mais rencontrent un obstacle.",
      "La tension augmente et les secrets commencent à apparaître.",
      "Un indice révèle une vérité inattendue.",
      "Les personnages doivent prendre une décision importante.",
      "La confrontation finale change le cours de l'histoire.",
      "L'aventure se termine sur une dernière révélation."
    ];

    const dialoguePairs = [
      ["Tu as vu ça ?", "Oui... et je crois que nous avons un problème."],
      ["On doit continuer ?", "Nous sommes déjà allés trop loin."],
      ["Je ne comprends plus rien.", "Fais-moi confiance, j'ai une idée."],
      ["Quelque chose approche !", "Alors préparons-nous."],
      ["La vérité était devant nous.", "Mais nous ne l'avions pas comprise."],
      ["C'est notre dernière chance.", "Alors ne la gâchons pas."],
      ["Tout se termine ici !", "Pas sans avoir découvert la vérité."],
      ["C'est enfin terminé ?", "Je l'espère..."]
    ];

    const endingText = {
      "Heureuse": "Les personnages réussissent leur mission et retrouvent la paix.",
      "Triste": "La victoire a un prix et les personnages doivent accepter leur perte.",
      "Surprenante": "Une dernière révélation change complètement le sens de l'aventure.",
      "Cliffhanger": "Une nouvelle menace apparaît au dernier instant. L'histoire continue..."
    };

    const result = document.querySelector("#storyResult");

    result.innerHTML = `
      <div style="background:#202338;padding:18px;border-radius:14px;">
        <h2>🎬 TON FILM ROBLOX</h2>

        <p><strong>Genre :</strong> ${escapeHTML(genre)}</p>
        <p><strong>Durée :</strong> ${duration} minute(s)</p>
        <p><strong>Fin :</strong> ${escapeHTML(ending)}</p>

        <h3>💡 Concept</h3>
        <p>${escapeHTML(idea)}</p>

        <h3>🎭 Distribution</h3>
        <p>${roles.map(escapeHTML).join("<br>")}</p>

        <h3>📽️ Déroulement</h3>

        ${scenes.map((scene, i) => `
          <article style="background:#30344c;padding:13px;margin:12px 0;border-radius:10px;">
            <h4>SCÈNE ${i + 1} — ${sceneTitles[i]}</h4>
            <p>${descriptions[i]}</p>
            <p><strong>${escapeHTML(names[i % names.length])} :</strong>
            « ${dialoguePairs[i][0]} »</p>
            <p><strong>${escapeHTML(names[(i + 1) % names.length])} :</strong>
            « ${dialoguePairs[i][1]} »</p>
          </article>
        `).join("")}

        <h3>🏁 FIN</h3>
        <p>${endingText[ending]}</p>

        <button id="copyScenario" type="button"
          style="padding:13px;width:100%;background:#7655ed;color:white;border:0;border-radius:10px;">
          📋 COPIER MON SCÉNARIO
        </button>
      </div>
    `;

    document.querySelector("#copyScenario").addEventListener("click", async () => {
      const text = result.innerText;

      try {
        await navigator.clipboard.writeText(text);
        alert("Ton scénario a été copié !");
      } catch {
        alert("La copie automatique est indisponible sur ce navigateur.");
      }
    });
  });
});
