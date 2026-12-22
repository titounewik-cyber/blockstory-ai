
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  // Elements already present in index.html
  const story = $("story");
  const duration = $("duration");
  const prepareBtn = $("prepareBtn");
  const result = $("result");
  const directMode = $("directMode");
  const guidedMode = $("guidedMode");
  const guidedQuestions = $("guidedQuestions");
  const heroName = $("heroName");
  const storyMood = $("storyMood");
  const storyEnding = $("storyEnding");

  if (!story || !duration || !prepareBtn || !result) {
    console.error("BLOCKSTORY : éléments HTML introuvables.");
    return;
  }

  let mode = "direct";
  let scenario = "";
  const characters = [];

  // Add a multiple-character area to the existing guided form.
  const characterArea = document.createElement("div");
  characterArea.id = "bsCharacters";
  characterArea.innerHTML = `
    <hr>
    <label for="bsCharacterName">PERSONNAGES SUPPLÉMENTAIRES</label>
    <input id="bsCharacterName" maxlength="40"
      placeholder="Nom du personnage">
    <input id="bsCharacterRole" maxlength="50"
      placeholder="Rôle : ami, rival, guide...">
    <input id="bsCharacterPersonality" maxlength="100"
      placeholder="Personnalité">
    <button id="bsAddCharacter" type="button">
      + Ajouter un personnage
    </button>
    <div id="bsCharacterList" aria-live="polite"></div>
  `;
  guidedQuestions.appendChild(characterArea);

  function setMode(nextMode) {
    mode = nextMode;

    directMode.classList.toggle("active", mode === "direct");
    guidedMode.classList.toggle("active", mode === "guided");

    guidedQuestions.hidden = mode !== "guided";
  }

  directMode.addEventListener("click", () => setMode("direct"));
  guidedMode.addEventListener("click", () => setMode("guided"));

  // Characters
  function renderCharacters() {
    const list = $("bsCharacterList");
    list.replaceChildren();

    characters.forEach((character, index) => {
      const row = document.createElement("div");
      row.style.cssText =
        "padding:10px;margin:8px 0;border-radius:8px;background:#25283b;";

      const description = document.createElement("span");
      description.textContent =
        `${character.name} — ${character.role} — ${character.personality}`;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Supprimer";
      remove.style.marginLeft = "10px";

      remove.addEventListener("click", () => {
        characters.splice(index, 1);
        renderCharacters();
      });

      row.append(description, remove);
      list.appendChild(row);
    });
  }

  $("bsAddCharacter").addEventListener("click", () => {
    const name = $("bsCharacterName").value.trim();
    const role = $("bsCharacterRole").value.trim();
    const personality =
      $("bsCharacterPersonality").value.trim() || "À définir";

    if (!name || !role) {
      alert("Indique au minimum le nom et le rôle du personnage.");
      return;
    }

    if (characters.length >= 8) {
      alert("Tu peux ajouter jusqu'à 8 personnages supplémentaires.");
      return;
    }

    characters.push({ name, role, personality });

    $("bsCharacterName").value = "";
    $("bsCharacterRole").value = "";
    $("bsCharacterPersonality").value = "";

    renderCharacters();
  });

  // Scenario templates
  const scenes = [
    {
      title: "L'ACCROCHE",
      action: "Une situation inhabituelle vient bouleverser le quotidien du personnage. Un détail attire son attention.",
      camera: "Plan large sur le décor, puis rapprochement sur le personnage.",
      dialogue: "Je ne pensais pas que cette journée allait commencer comme ça..."
    },
    {
      title: "LA DÉCOUVERTE",
      action: "Le personnage découvre un indice qui lui donne une nouvelle piste à suivre.",
      camera: "Gros plan sur l'indice, puis réaction du personnage.",
      dialogue: "Attends... tu as vu ce que je viens de trouver ?"
    },
    {
      title: "LE PREMIER OBSTACLE",
      action: "Un événement inattendu complique la progression. Le personnage doit trouver une solution.",
      camera: "Travelling dynamique pour accompagner l'action.",
      dialogue: "On ne pourra pas continuer comme ça. Il faut réfléchir."
    },
    {
      title: "LA TENSION MONTE",
      action: "Les indices commencent à se rejoindre. Le personnage comprend que l'affaire est plus importante qu'il ne le pensait.",
      camera: "Alternance de plans rapprochés et de plans larges.",
      dialogue: "Je crois qu'on est beaucoup plus près de la vérité qu'on le pense."
    },
    {
      title: "LA RÉVÉLATION",
      action: "Un nouvel élément révèle une partie de la vérité et change la compréhension de l'histoire.",
      camera: "Gros plan cinématique sur le personnage.",
      dialogue: "Tout était là depuis le début..."
    },
    {
      title: "LE MOMENT DÉCISIF",
      action: "Le personnage doit prendre une décision importante qui déterminera la suite de l'aventure.",
      camera: "Plan lent, musique qui monte progressivement.",
      dialogue: "C'est maintenant que tout se joue."
    },
    {
      title: "LE DÉNOUEMENT",
      action: "Les conséquences des événements apparaissent. Le personnage arrive au terme de son aventure.",
      camera: "Plan final large avec transition progressive.",
      dialogue: "Après tout ça... je crois que rien ne sera plus comme avant."
    }
  ];

  const endings = {
    surprise:
      "Un dernier événement révèle une vérité que personne n'avait anticipée.",
    positive:
      "Le personnage atteint son objectif et peut enfin profiter du résultat de ses efforts.",
    ouverte:
      "Un nouvel indice apparaît dans la dernière scène. Une suite est possible."
  };

  function addText(parent, tag, content) {
    const element = document.createElement(tag);
    element.textContent = content;
    parent.appendChild(element);
    return element;
  }

  function buildScenario() {
    const idea = story.value.trim();

    if (!idea) {
      alert("Décris ton idée avant de créer ton scénario !");
      story.focus();
      return;
    }

    const seconds = parseInt(duration.value, 10) || 60;
    const sceneCount = seconds <= 30 ? 3 : seconds <= 60 ? 5 : 7;

    const hero = mode === "guided" && heroName.value.trim()
      ? heroName.value.trim()
      : "Le personnage principal";

    const mood = mode === "guided"
      ? storyMood.value
      : "Aventure et mystère";

    const ending = mode === "guided"
      ? storyEnding.value
      : "surprise";

    const cast = [
      { name: hero, role: "Personnage principal", personality: "À définir" },
      ...characters
    ];

    const castText = cast.map(character =>
      `${character.name} — ${character.role} — ${character.personality}`
    );

    const sceneText = scenes.slice(0, sceneCount).map((scene, index) => {
      const speaker = cast[index % cast.length];
      const secondSpeaker = cast[(index + 1) % cast.length];

      return {
        title: `SCÈNE ${index + 1} — ${scene.title}`,
        action: scene.action,
        dialogue:
          `${speaker.name} : « ${scene.dialogue} »\n` +
          `${secondSpeaker.name} : « On doit continuer. »`,
        camera: scene.camera,
        mood: mood
      };
    });

    scenario =
`========================================
          BLOCKSTORY AI
          SCÉNARIO CINÉMATIQUE
========================================

IDÉE DE DÉPART
${idea}

GENRE / AMBIANCE
${mood}

DURÉE
${seconds} secondes

MODE
${mode === "direct" ? "Génération directe" : "Assistant guidé"}

========================================
             PERSONNAGES
========================================

${castText.join("\n")}

========================================
              SCÉNARIO
========================================

${sceneText.map(scene =>
`${scene.title}

ACTION :
${scene.action}

DIALOGUES :
${scene.dialogue}

CAMÉRA :
${scene.camera}

AMBIANCE :
${scene.mood}

`).join("\n")}

========================================
                 FIN
========================================

${endings[ending] || endings.surprise}

========================================
           FIN DU SCÉNARIO
========================================`;

    displayScenario(sceneText, castText, idea, mood, seconds, ending);
  }

  function displayScenario(sceneText, castText, idea, mood, seconds, ending) {
    result.replaceChildren();

    const card = document.createElement("div");
    card.style.cssText =
      "padding:18px;border-radius:14px;background:#202338;";

    addText(card, "h2", "🎬 TON FILM ROBLOX");
    addText(card, "p", `Durée : ${seconds} secondes`);
    addText(card, "p", `Ambiance : ${mood}`);

    addText(card, "h3", "💡 Concept");
    addText(card, "p", idea);

    addText(card, "h3", "🎭 Personnages");
    castText.forEach(character => addText(card, "p", character));

    addText(card, "h3", "📽️ Déroulement");

    sceneText.forEach(scene => {
      const sceneCard = document.createElement("article");
      sceneCard.style.cssText =
        "background:#30344c;padding:14px;margin:12px 0;border-radius:10px;";

      addText(sceneCard, "h4", scene.title);
      addText(sceneCard, "p", `Action : ${scene.action}`);
      addText(sceneCard, "p", `Dialogues : ${scene.dialogue}`);
      addText(sceneCard, "p", `Caméra : ${scene.camera}`);

      card.appendChild(sceneCard);
    });

    addText(card, "h3", "🏁 FIN");
    addText(card, "p", endings[ending] || endings.surprise);

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn btn-primary";
    copy.textContent = "📋 Copier mon scénario";

    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(scenario);
        copy.textContent = "✓ Scénario copié !";
      } catch {
        const area = document.createElement("textarea");
        area.value = scenario;
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        area.remove();
        copy.textContent = copied
          ? "✓ Scénario copié !"
          : "Copie impossible";
      }
    });

    card.appendChild(copy);
    result.appendChild(card);
    result.hidden = false;
  }

  prepareBtn.addEventListener("click", buildScenario);

  // Language switch
  const langBtn = $("langBtn");
  let language = "fr";

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      language = language === "fr" ? "en" : "fr";
      document.documentElement.lang = language;

      document.querySelectorAll("[data-fr][data-en]").forEach(element => {
        element.innerHTML = element.dataset[language];
      });

      document.querySelectorAll(
        "[data-fr-placeholder][data-en-placeholder]"
      ).forEach(element => {
        element.placeholder =
          element.dataset[language + "Placeholder"];
      });

      langBtn.textContent = language === "fr" ? "FR / EN" : "EN / FR";
    });
  }

  // Login dialog
  const loginBtn = $("loginBtn");
  const loginDialog = $("loginDialog");

  if (loginBtn && loginDialog) {
    loginBtn.addEventListener("click", () => {
      if (typeof loginDialog.showModal === "function") {
        loginDialog.showModal();
      }
    });
  }

  // Initial state
  setMode("direct");
  result.hidden = true;

  console.log("BLOCKSTORY AI V0.3 initialisé.");
});
