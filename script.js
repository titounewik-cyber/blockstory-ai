
document.addEventListener("DOMContentLoaded", () => {
  const characters = [];
  const genres = [
    "Aventure", "Horreur", "Action",
    "Survie", "Mystère", "Humour"
  ];

  const endings = [
    "Heureuse", "Triste",
    "Surprenante", "Cliffhanger"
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

  // Création de l'espace studio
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
    (document.querySelector("main") || document.body)
      .appendChild(panel);
  }

  panel.innerHTML = `
    <h2>🎬 BLOCKSTORY STUDIO</h2>
    <p>Construis ton prochain film Roblox.</p>
    <hr>

    <h3>🎭 Personnages</h3>

    <input id="characterNameV03"
      placeholder="Nom du personnage"
      maxlength="40"
      style="width:100%;padding:12px;margin:6px 0;box-sizing:border-box;">

    <input id="characterRoleV03"
      placeholder="Rôle : héros, méchant, ami..."
      maxlength="60"
      style="width:100%;padding:12px;margin:6px 0;box-sizing:border-box;">

    <input id="characterPersonalityV03"
      placeholder="Personnalité"
      maxlength="100"
      style="width:100%;padding:12px;margin:6px 0;box-sizing:border-box;">

    <button id="addCharacterV03" type="button">
      + Ajouter un personnage
    </button>

    <div id="characterListV03"></div>
    <hr>

    <h3>🌍 Univers</h3>
    <select id="storyGenreV03" style="width:100%;padding:12px;">
      ${genres.map(g => `<option>${g}</option>`).join("")}
    </select>

    <h3>⏱️ Durée</h3>
    <select id="storyDurationV03" style="width:100%;padding:12px;">
      <option value="1">1 minute</option>
      <option value="3" selected>3 minutes</option>
      <option value="5">5 minutes</option>
      <option value="10">10 minutes</option>
    </select>

    <h3>🎞️ Type de fin</h3>
    <select id="storyEndingV03" style="width:100%;padding:12px;">
      ${endings.map(e => `<option>${e}</option>`).join("")}
    </select>

    <h3>💡 Ton idée</h3>
    <textarea id="storyIdeaV03"
      placeholder="Décris ton histoire Roblox..."
      maxlength="2000"
      style="width:100%;min-height:110px;padding:12px;box-sizing:border-box;"></textarea>

    <button id="createStoryV03" type="button"
      style="padding:14px;width:100%;margin-top:15px;background:#7655ed;color:white;border:0;border-radius:10px;font-weight:bold;">
      ✨ CRÉER MON HISTOIRE
    </button>

    <div id="storyResultV03" style="margin-top:20px;"></div>
  `;

  // Ajouter un personnage
  document.querySelector("#addCharacterV03")
    .addEventListener("click", () => {

      const name = document.querySelector("#characterNameV03").value.trim();
      const role = document.querySelector("#characterRoleV03").value.trim();
      const personality = document.querySelector("#characterPersonalityV03").value.trim();

      if (!name || !role) {
        alert("Indique le nom et le rôle du personnage !");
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

      document.querySelector("#characterNameV03").value = "";
      document.querySelector("#characterRoleV03").value = "";
      document.querySelector("#characterPersonalityV03").value = "";

      updateCharacters();
    });

  function updateCharacters() {
    const list = document.querySelector("#characterListV03");

    list.innerHTML = characters.map((c, i) => `
      <div style="background:#22263a;padding:10px;margin:8px 0;border-radius:8px;">
        <strong>${escapeHTML(c.name)}</strong>
        <p>${escapeHTML(c.role)} — ${escapeHTML(c.personality)}</p>
        <button data-remove-v03="${i}" type="button">
          Supprimer
        </button>
      </div>
    `).join("");

    list.querySelectorAll("[data-remove-v03]")
      .forEach(button => {
        button.addEventListener("click", () => {
          characters.splice(Number(button.dataset.removeV03), 1);
          updateCharacters();
        });
      });
  }

  // Génération du scénario
  document.querySelector("#createStoryV03")
    .addEventListener("click", () => {

      const idea = document.querySelector("#storyIdeaV03").value.trim();
      const genre = document.querySelector("#storyGenreV03").value;
      const duration = Number(document.querySelector("#storyDurationV03").value);
      const ending = document.querySelector("#storyEndingV03").value;

      if (!idea) {
        alert("Décris ton idée avant de commencer !");
        return;
      }

      const names = characters.length
        ? characters.map(c => c.name)
        : ["Le héros", "Son ami", "Le mystérieux inconnu"];

      const roles = characters.length
        ? characters.map(c =>
          `${c.name} : ${c.role}, ${c.personality}`
        )
        : ["Personnages à définir"];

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

      const descriptions = [
        "Le personnage principal découvre une situation inhabituelle.",
        "Un événement mystérieux bouleverse son quotidien.",
        "Les personnages cherchent une solution mais rencontrent un obstacle.",
        "La tension augmente et les secrets commencent à apparaître.",
        "Un indice révèle une vérité inattendue.",
        "Les personnages doivent prendre une décision importante.",
        "La confrontation finale change le cours de l'histoire.",
        "L'aventure se termine sur une dernière révélation."
      ];

      const dialogues = [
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

      const count = Math.max(3, Math.min(8, duration));

      const scenes = sceneTitles.slice(0, count);

      const result = document.querySelector("#storyResultV03");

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
              <h4>SCÈNE ${i + 1} — ${scene}</h4>
              <p>${descriptions[i]}</p>
              <p><strong>${escapeHTML(names[i % names.length])} :</strong>
              « ${dialogues[i][0]} »</p>
              <p><strong>${escapeHTML(names[(i + 1) % names.length])} :</strong>
              « ${dialogues[i][1]} »</p>
            </article>
          `).join("")}

          <h3>🏁 FIN</h3>
          <p>${endingText[ending]}</p>

          <button id="copyScenarioV03" type="button"
            style="padding:13px;width:100%;background:#7655ed;color:white;border:0;border-radius:10px;">
            📋 COPIER MON SCÉNARIO
          </button>
        </div>
      `;

      document.querySelector("#copyScenarioV03")
        .addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(result.innerText);
            alert("Ton scénario a été copié !");
          } catch {
            alert("Copie indisponible sur ce navigateur.");
          }
        });
    });
});
