
document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main") || document.body;

  if (document.getElementById("blockstoryStudio")) return;

  const studio = document.createElement("section");
  studio.id = "blockstoryStudio";

  studio.innerHTML = `
    <div class="bs-container">
      <h1>🎬 BLOCKSTORY AI</h1>
      <p>Ton studio de création d'histoires Roblox</p>

      <hr>

      <h2>👤 Tes personnages</h2>

      <input id="characterNameV03"
        placeholder="Nom du personnage">

      <select id="characterRoleV03">
        <option value="Héros">Héros</option>
        <option value="Ami">Ami</option>
        <option value="Rival">Rival</option>
        <option value="Méchant">Méchant</option>
        <option value="Mystérieux">Personnage mystérieux</option>
      </select>

      <input id="characterPersonalityV03"
        placeholder="Personnalité du personnage">

      <button id="addCharacterV03">
        Ajouter le personnage
      </button>

      <div id="characterListV03">
        Aucun personnage ajouté.
      </div>

      <hr>

      <h2>📖 Création de ton histoire</h2>

      <label for="storyGenreV03">Genre :</label>
      <select id="storyGenreV03">
        <option value="Aventure">Aventure</option>
        <option value="Horreur">Horreur</option>
        <option value="Mystère">Mystère</option>
        <option value="Action">Action</option>
        <option value="Fantastique">Fantastique</option>
        <option value="Survie">Survie</option>
        <option value="Émotion">Émotion</option>
      </select>

      <label for="storyDurationV03">Durée :</label>
      <select id="storyDurationV03">
        <option value="Courte">Courte</option>
        <option value="Moyenne" selected>Moyenne</option>
        <option value="Longue">Longue</option>
      </select>

      <label for="storyEndingV03">Type de fin :</label>
      <select id="storyEndingV03">
        <option value="Heureuse">Heureuse</option>
        <option value="Triste">Triste</option>
        <option value="Inattendue">Inattendue</option>
        <option value="Ouverte">Ouverte (suite possible)</option>
      </select>

      <label for="storyIdeaV03">Ton idée de départ :</label>
      <textarea id="storyIdeaV03"
        placeholder="Décris ton idée d'histoire..."></textarea>

      <button id="createStoryV03">
        ✨ Créer mon scénario
      </button>

      <div id="storyResultV03" aria-live="polite"></div>

      <button id="copyScenarioV03" hidden>
        📋 Copier le scénario
      </button>
    </div>
  `;

  main.appendChild(studio);

  const characters = [];
  let generatedScenario = "";

  const $ = id => document.getElementById(id);

  function renderCharacters() {
    const list = $("characterListV03");
    list.innerHTML = "";

    if (characters.length === 0) {
      list.textContent = "Aucun personnage ajouté.";
      return;
    }

    characters.forEach((character, index) => {
      const item = document.createElement("div");
      item.className = "bs-character";

      const description = document.createElement("span");
      description.textContent =
        `${character.name} — ${character.role} — ${character.personality}`;

      const remove = document.createElement("button");
      remove.textContent = "Supprimer";

      remove.addEventListener("click", () => {
        characters.splice(index, 1);
        renderCharacters();
      });

      item.append(description, remove);
      list.appendChild(item);
    });
  }

  $("addCharacterV03").addEventListener("click", () => {
    const name = $("characterNameV03").value.trim();
    const role = $("characterRoleV03").value;
    const personality =
      $("characterPersonalityV03").value.trim() || "Non précisée";

    if (!name) {
      alert("Entre un nom pour ton personnage !");
      return;
    }

    characters.push({ name, role, personality });

    $("characterNameV03").value = "";
    $("characterPersonalityV03").value = "";

    renderCharacters();
  });

  function makeScene(number, title, description, dialogue) {
    return `
SCÈNE ${number} — ${title}

Description :
${description}

Dialogue :
${dialogue}
`;
  }

  $("createStoryV03").addEventListener("click", () => {
    const genre = $("storyGenreV03").value;
    const duration = $("storyDurationV03").value;
    const ending = $("storyEndingV03").value;

    const idea =
      $("storyIdeaV03").value.trim() ||
      "Une aventure commence dans un univers Roblox mystérieux.";

    const names = characters.length
      ? characters.map(c => c.name)
      : ["Alex", "Sam"];

    const hero = names[0];
    const friend = names[1] || "Un mystérieux inconnu";

    const personalities = characters
      .map(c => `${c.name} (${c.role}, ${c.personality})`)
      .join("\n");

    const sceneCount =
      duration === "Courte" ? 3 :
      duration === "Longue" ? 7 : 5;

    const sceneIdeas = [
      ["Le commencement",
       "L'histoire débute. Le décor est présenté et les personnages découvrent que quelque chose ne va pas."],

      ["Le premier indice",
       "Un événement inattendu vient bouleverser la situation. Les personnages décident de mener leur enquête."],

      ["Une découverte",
       "Les héros découvrent un secret qui change complètement leur vision de la situation."],

      ["Le danger approche",
       "La tension monte. Les personnages doivent faire un choix difficile et agir ensemble."],

      ["Le grand affrontement",
       "Le moment décisif arrive. Les personnages doivent utiliser tout ce qu'ils ont appris."],

      ["La révélation",
       "Un dernier élément vient révéler la vérité et surprendre les personnages."],

      ["Le dénouement",
       "L'histoire se termine et montre les conséquences de toutes les décisions prises."]
    ];

    const dialogues = [
      `${hero} : Je crois qu'on vient de découvrir quelque chose d'important.`,
      `${friend} : Tu es sûr de vouloir continuer ? On ne sait pas ce qui nous attend.`,
      `${hero} : On est arrivés jusque-là. Il faut découvrir la vérité.`,
      `${friend} : Alors, quoi qu'il arrive, on reste ensemble.`
    ];

    const scenes = sceneIdeas.slice(0, sceneCount).map((scene, index) => {
      return makeScene(
        index + 1,
        scene[0],
        scene[1],
        dialogues[index % dialogues.length]
      );
    });

    const endingText = {
      Heureuse:
        "Les personnages réussissent leur mission et retrouvent la paix.",

      Triste:
        "La victoire a un prix et les personnages doivent accepter une perte importante.",

      Inattendue:
        "Un retournement de situation révèle que tout n'était pas ce que les héros pensaient.",

      Ouverte:
        "Une dernière scène laisse apparaître un nouvel événement : l'aventure n'est peut-être pas terminée."
    };

    generatedScenario = `
BLOCKSTORY AI — SCÉNARIO

GENRE : ${genre}
DURÉE : ${duration}
FIN : ${ending}

IDÉE DE DÉPART :
${idea}

PERSONNAGES :
${personalities || "Personnages principaux : " + names.join(", ")}

${scenes.join("\n")}

FIN :
${endingText[ending]}
`;

    $("storyResultV03").textContent = generatedScenario;
    $("copyScenarioV03").hidden = false;
  });

  $("copyScenarioV03").addEventListener("click", async () => {
    if (!generatedScenario) return;

    try {
      await navigator.clipboard.writeText(generatedScenario);
      alert("Scénario copié !");
    } catch (error) {
      const area = document.createElement("textarea");
      area.value = generatedScenario;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      alert("Scénario copié !");
    }
  });
});
