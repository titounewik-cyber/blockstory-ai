
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);

  // ELEMENTS PRINCIPAUX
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

  let mode = "direct";
  let currentScenario = "";
  let language = "fr";

  // SECURITE : afficher du texte sans interpréter le HTML utilisateur
  function showResult(content) {
    result.replaceChildren();

    const pre = document.createElement("pre");
    pre.textContent = content;
    pre.style.whiteSpace = "pre-wrap";
    pre.style.overflowWrap = "anywhere";
    pre.style.fontFamily = "inherit";
    pre.style.lineHeight = "1.7";
    pre.style.margin = "0";

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "btn btn-primary";
    copyButton.textContent =
      language === "fr" ? "📋 Copier mon scénario" : "📋 Copy my script";

    copyButton.style.marginTop = "18px";

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(currentScenario);
        copyButton.textContent =
          language === "fr" ? "Copié !" : "Copied!";
      } catch {
        pre.focus?.();
        alert(
          language === "fr"
            ? "Copie indisponible sur ce navigateur."
            : "Copy unavailable in this browser."
        );
      }
    });

    result.append(pre, copyButton);
    result.hidden = false;
  }

  // CHOIX DU MODE
  function setMode(newMode) {
    mode = newMode;

    directMode.classList.toggle("active", mode === "direct");
    guidedMode.classList.toggle("active", mode === "guided");

    guidedQuestions.hidden = mode !== "guided";
  }

  directMode.addEventListener("click", () => setMode("direct"));
  guidedMode.addEventListener("click", () => setMode("guided"));

  // CONSTRUCTION DU SCENARIO
  function generateScenario() {
    const idea = story.value.trim();

    if (!idea) {
      alert(
        language === "fr"
          ? "Décris ton idée avant de créer ton scénario."
          : "Describe your idea before creating your script."
      );
      story.focus();
      return;
    }

    const durationValue = duration.value;
    const durationSeconds = parseInt(durationValue, 10) || 60;

    const hero = mode === "guided" && heroName.value.trim()
      ? heroName.value.trim()
      : (language === "fr" ? "Le joueur principal" : "The main player");

    const mood = mode === "guided"
      ? storyMood.value
      : (language === "fr" ? "Aventure et mystère" : "Adventure and mystery");

    const ending = mode === "guided"
      ? storyEnding.value
      : "surprise";

    const sceneCount =
      durationSeconds <= 30 ? 3 :
      durationSeconds <= 60 ? 5 : 7;

    const sceneTemplates = [
      {
        title: "L'ACCROCHE",
        description:
          "Une situation inhabituelle attire l'attention du personnage. Quelque chose semble différent dans cet univers.",
        camera: "Plan large du décor, puis rapprochement sur le personnage."
      },
      {
        title: "LA DECOUVERTE",
        description:
          "Le personnage découvre un premier indice qui donne une nouvelle direction à l'histoire.",
        camera: "Plan rapproché sur l'indice, puis réaction du personnage."
      },
      {
        title: "LE PREMIER OBSTACLE",
        description:
          "Un problème inattendu empêche le personnage de poursuivre son objectif aussi facilement que prévu.",
        camera: "Travelling dynamique pour accompagner le déplacement."
      },
      {
        title: "LA TENSION MONTE",
        description:
          "Les événements s'accélèrent. Le personnage comprend que la situation est plus importante qu'il ne le pensait.",
        camera: "Alternance de plans rapprochés et de plans larges."
      },
      {
        title: "LA REVELATION",
        description:
          "Un nouvel élément permet de comprendre une partie du mystère.",
        camera: "Gros plan sur le personnage et révélation progressive."
      },
      {
        title: "LE MOMENT DECISIF",
        description:
          "Le personnage doit prendre une décision qui va déterminer la suite de son aventure.",
        camera: "Plan cinématique avec mouvement de caméra lent."
      },
      {
        title: "LE DENOUEMENT",
        description:
          "Les conséquences des événements apparaissent et l'histoire arrive à son moment final.",
        camera: "Plan final large avec transition progressive."
      }
    ];

    const dialogueTemplates = [
      "Je ne pensais pas découvrir quelque chose comme ça...",
      "Attends, quelque chose ne tourne pas rond.",
      "On doit comprendre ce qui se passe.",
      "Je crois que nous avons raté un détail important.",
      "Maintenant, tout commence à prendre sens.",
      "Il ne reste plus qu'une seule décision à prendre.",
      "Cette aventure est loin d'être terminée..."
    ];

    const endingTexts = {
      surprise:
        "Une dernière révélation bouleverse tout ce que le personnage croyait savoir.",
      positive:
        "Le personnage atteint son objectif et découvre une nouvelle possibilité.",
      ouverte:
        "Un nouvel événement apparaît dans la dernière scène. Une suite est possible."
    };

    const sceneList = sceneTemplates
      .slice(0, sceneCount)
      .map((scene, index) => {
        return `
SCÈNE ${index + 1} — ${scene.title}

ACTION :
${scene.description}

DIALOGUE :
${hero} : « ${dialogueTemplates[index]} »

MISE EN SCÈNE :
${scene.camera}

AMBIANCE :
${mood}
`;
      });

    currentScenario = `
==================================
       BLOCKSTORY AI
       PROJET CINÉMATIQUE
==================================

IDÉE ORIGINALE :
${idea}

PERSONNAGE PRINCIPAL :
${hero}

AMBIANCE :
${mood}

DURÉE :
${durationSeconds} secondes

MODE :
${mode === "direct" ? "Génération directe" : "Assistant guidé"}

==================================
          SCÉNARIO
==================================

${sceneList.join("\n")}

==================================
             FIN
==================================

${endingTexts[ending] || endingTexts.surprise}

==================================
       FIN DU SCÉNARIO
==================================
`;

    showResult(currentScenario);
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  prepareBtn.addEventListener("click", generateScenario);

  // TRADUCTION FR / EN
  const langBtn = $("langBtn");

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      language = language === "fr" ? "en" : "fr";

      document.documentElement.lang = language;

      document.querySelectorAll("[data-fr][data-en]").forEach(element => {
        element.innerHTML =
          element.dataset[language];
      });

      document.querySelectorAll("[data-fr-placeholder][data-en-placeholder]")
        .forEach(element => {
          element.placeholder =
            element.dataset[language + "Placeholder"];
        });

      langBtn.textContent = language === "fr" ? "FR / EN" : "EN / FR";

      if (currentScenario) {
        showResult(currentScenario);
      }
    });
  }

  // FENETRE DE CONNEXION
  const loginBtn = $("loginBtn");
  const loginDialog = $("loginDialog");

  if (loginBtn && loginDialog) {
    loginBtn.addEventListener("click", () => {
      if (typeof loginDialog.showModal === "function") {
        loginDialog.showModal();
      } else {
        loginDialog.setAttribute("open", "");
      }
    });
  }

  // INITIALISATION
  setMode("direct");
  result.hidden = true;

  console.log("BLOCKSTORY AI : interface initialisée.");
});
