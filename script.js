(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const state = { mode: "direct", language: "fr", characters: [], lastText: "" };

  const translations = {
    fr: {
      save:"Sauvegarder", eyebrow:"ROBLOX STORY CREATION STUDIO", heroText:"Transforme une idée en scénario Roblox cinématique, scène après scène.",
      workspace:"WORKSPACE", createTitle:"Créer une histoire", direct:"Mode direct", guided:"Mode guidé", ideaLabel:"Ton idée d'histoire",
      ideaHelp:"Décris le point de départ de ton histoire.", heroLabel:"Nom du héros", moodLabel:"Ambiance", mystery:"Mystère / suspense",
      adventure:"Aventure", comedy:"Comédie", action:"Action", drama:"Drame", fantasy:"Fantastique", endingLabel:"Type de fin",
      twist:"Retournement de situation", happy:"Positive", open:"Ouverte / mystérieuse", sad:"Émotionnelle", genreLabel:"Genre",
      durationLabel:"Durée estimée", short:"1–2 minutes", medium:"3–5 minutes", long:"6–10 minutes", cast:"CASTING",
      characters:"Personnages", hero:"Héros", ally:"Allié", rival:"Rival", antagonist:"Antagoniste", other:"Autre", add:"+ Ajouter",
      generate:"Générer mon scénario", localNote:"Génération locale de démonstration — aucune clé API requise.",
      studioOutput:"STUDIO OUTPUT", scenario:"Ton scénario", emptyTitle:"Ton prochain univers commence ici.",
      emptyText:"Renseigne ton idée puis lance la création pour obtenir un scénario structuré.",
      featureOne:"Univers Roblox", featureOneText:"Pensé pour tes histoires", featureTwo:"Scènes cinématiques",
      featureTwoText:"Caméra, ambiance et dialogues", featureThree:"Ton casting", featureThreeText:"Des personnages personnalisés",
      footerNote:"Création de scénarios — version navigateur", characterNamePlaceholder:"Nom du personnage",
      personalityPlaceholder:"Personnalité (facultatif)", needIdea:"Écris d'abord une idée d'histoire.",
      characterRequired:"Ajoute un nom de personnage.", characterLimit:"Tu peux ajouter jusqu'à 8 personnages.",
      generated:"Scénario créé.", copied:"Scénario copié.", saved:"Projet sauvegardé sur cet appareil.",
      noSave:"Aucun projet sauvegardé sur cet appareil.", downloaded:"Fichier téléchargé."
    },
    en: {
      save:"Save", eyebrow:"ROBLOX STORY CREATION STUDIO", heroText:"Turn an idea into a cinematic Roblox script, scene by scene.",
      workspace:"WORKSPACE", createTitle:"Create a story", direct:"Direct mode", guided:"Guided mode", ideaLabel:"Your story idea",
      ideaHelp:"Describe the starting point of your story.", heroLabel:"Hero name", moodLabel:"Mood", mystery:"Mystery / suspense",
      adventure:"Adventure", comedy:"Comedy", action:"Action", drama:"Drama", fantasy:"Fantasy", endingLabel:"Ending type",
      twist:"Plot twist", happy:"Positive", open:"Open / mysterious", sad:"Emotional", genreLabel:"Genre",
      durationLabel:"Estimated duration", short:"1–2 minutes", medium:"3–5 minutes", long:"6–10 minutes", cast:"CAST",
      characters:"Characters", hero:"Hero", ally:"Ally", rival:"Rival", antagonist:"Antagonist", other:"Other", add:"+ Add",
      generate:"Generate my script", localNote:"Local demo generation — no API key required.",
      studioOutput:"STUDIO OUTPUT", scenario:"Your script", emptyTitle:"Your next universe starts here.",
      emptyText:"Enter your idea and start creating to get a structured script.",
      featureOne:"Roblox universe", featureOneText:"Made for your stories", featureTwo:"Cinematic scenes",
      featureTwoText:"Camera, mood and dialogue", featureThree:"Your cast", featureThreeText:"Custom characters",
      footerNote:"Script creation — browser version", characterNamePlaceholder:"Character name",
      personalityPlaceholder:"Personality (optional)", needIdea:"Enter a story idea first.",
      characterRequired:"Enter a character name.", characterLimit:"You can add up to 8 characters.",
      generated:"Script created.", copied:"Script copied.", saved:"Project saved on this device.",
      noSave:"No project saved on this device.", downloaded:"File downloaded."
    }
  };

  const roleNames = {
    fr: {hero:"Héros",ally:"Allié",rival:"Rival",antagonist:"Antagoniste",other:"Autre"},
    en: {hero:"Hero",ally:"Ally",rival:"Rival",antagonist:"Antagonist",other:"Other"}
  };
  const moodNames = {
    fr:{mystery:"Mystère / suspense",adventure:"Aventure",comedy:"Comédie",action:"Action",drama:"Drame",fantasy:"Fantastique"},
    en:{mystery:"Mystery / suspense",adventure:"Adventure",comedy:"Comedy",action:"Action",drama:"Drama",fantasy:"Fantasy"}
  };

  function t(key){ return translations[state.language][key] || key; }
  function showToast(message){
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
  }
  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function setMode(mode){
    state.mode = mode;
    $("directMode").classList.toggle("active", mode === "direct");
    $("guidedMode").classList.toggle("active", mode === "guided");
    $("directMode").setAttribute("aria-pressed", String(mode === "direct"));
    $("guidedMode").setAttribute("aria-pressed", String(mode === "guided"));
    $("guidedQuestions").hidden = mode !== "guided";
  }
  function renderCharacters(){
    $("characterCount").textContent = String(state.characters.length);
    $("characterList").innerHTML = "";
    state.characters.forEach((character, index) => {
      const li = document.createElement("li");
      li.className = "character-item";
      const info = document.createElement("span");
      info.textContent = `${character.name} — ${roleNames[state.language][character.role]}${character.personality ? " · " + character.personality : ""}`;
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "remove-character"; remove.textContent = "×";
      remove.setAttribute("aria-label", state.language === "fr" ? "Supprimer " + character.name : "Remove " + character.name);
      remove.addEventListener("click", () => { state.characters.splice(index, 1); renderCharacters(); });
      li.append(info, remove); $("characterList").appendChild(li);
    });
  }
  function addCharacter(){
    const name = $("characterName").value.trim();
    if (!name) return showToast(t("characterRequired"));
    if (state.characters.length >= 8) return showToast(t("characterLimit"));
    state.characters.push({name, role:$("characterRole").value, personality:$("characterPersonality").value.trim()});
    $("characterName").value = ""; $("characterPersonality").value = "";
    renderCharacters();
  }
  function getEnding(ending){
    const fr = {
      twist:"Au moment où tout semble terminé, un détail révèle que la personne qui aidait le groupe connaissait la vérité depuis le début.",
      happy:"Après leur dernière épreuve, les personnages réussissent à se retrouver et décident de reconstruire leur monde ensemble.",
      open:"La situation semble réglée, mais un dernier indice apparaît. L'histoire s'arrête sur une nouvelle question.",
      sad:"La victoire a un prix : les personnages doivent accepter une séparation et garder en mémoire ce qu'ils ont traversé."
    };
    const en = {
      twist:"Just when everything seems over, one detail reveals that the person helping the group knew the truth all along.",
      happy:"After their final challenge, the characters reunite and decide to rebuild their world together.",
      open:"The situation seems resolved, but one final clue appears. The story ends with a new question.",
      sad:"Victory comes at a cost: the characters must accept a separation and remember what they went through."
    };
    return (state.language === "fr" ? fr : en)[ending] || fr.twist;
  }
  function generateStory(){
    const idea = $("story").value.trim();
    if (!idea) { $("story").focus(); return showToast(t("needIdea")); }
    const hero = state.mode === "guided" && $("heroName").value.trim() ? $("heroName").value.trim() : (state.characters.find(c=>c.role==="hero")?.name || (state.language==="fr"?"Le joueur":"The player"));
    const mood = state.mode === "guided" ? $("storyMood").value : $("genre").value;
    const ending = state.mode === "guided" ? $("storyEnding").value : "twist";
    const duration = $("duration").value;
    const count = duration === "short" ? 3 : duration === "long" ? 7 : 5;
    const en = state.language === "en";
    const title = en ? "The hidden signal" : "Le signal caché";
    const intro = en
      ? `${hero} discovers that the world described in the idea is hiding a secret. The first clue turns an ordinary day into a mission where every choice matters.`
      : `${hero} découvre que l'univers décrit dans l'idée cache un secret. Le premier indice transforme une journée ordinaire en mission où chaque décision compte.`;
    const beats = en ? [
      ["A strange beginning","The story opens on a wide shot of the location. The atmosphere is established before the first unusual event interrupts the routine.","A distant sound or visual clue draws the hero's attention.","I don't think this is a coincidence."],
      ["The first clue","The hero explores the area and finds an object, message or character connected to the mystery.","A close-up reveals a detail that was easy to miss.","Someone wanted us to find this."],
      ["A new ally","A new character appears and offers help, but their intentions are not completely clear.","Use alternating close-ups during the conversation.","We can solve this together, but you need to trust me."],
      ["The turning point","A discovery changes the meaning of the first clue. The characters must choose what to do next.","The music rises; cut briefly to silence before the reveal.","We've misunderstood everything."],
      ["The final decision","The hero faces the main challenge and uses what the group has learned.","Dynamic tracking shot, then a steady close-up on the decision.","Whatever happens, we finish this."],
      ["The last obstacle","A final complication tests the group's cooperation and courage.","Fast cuts between the characters, then a wide shot.","Stay together. We are nearly there."],
      ["After the reveal","The characters deal with the consequences and discover what the next chapter could hold.","Slow pull-back; leave one visual detail unexplained.","This isn't the end, is it?"]
    ] : [
      ["Un début étrange","L'histoire s'ouvre sur un plan large du lieu. L'ambiance s'installe avant qu'un événement inhabituel vienne interrompre la routine.","Un son lointain ou un indice visuel attire l'attention du héros.","Je ne pense pas que ce soit une coïncidence."],
      ["Le premier indice","Le héros explore les environs et découvre un objet, un message ou un personnage lié au mystère.","Un gros plan révèle un détail facile à manquer.","Quelqu'un voulait qu'on trouve ça."],
      ["Un nouvel allié","Un nouveau personnage apparaît et propose son aide, mais ses intentions restent difficiles à comprendre.","Alterner les gros plans pendant le dialogue.","On peut résoudre ça ensemble, mais tu dois me faire confiance."],
      ["Le retournement","Une découverte change le sens du premier indice. Les personnages doivent choisir la suite.","La musique monte, puis coupure brève avant la révélation.","On s'est trompés depuis le début."],
      ["La décision finale","Le héros affronte le défi principal et utilise tout ce que le groupe a appris.","Travelling dynamique, puis gros plan fixe sur la décision.","Quoi qu'il arrive, on va jusqu'au bout."],
      ["Le dernier obstacle","Une complication met à l'épreuve la coopération et le courage du groupe.","Plans rapides sur les personnages, puis plan large.","Restez ensemble. On y est presque."],
      ["Après la révélation","Les personnages assument les conséquences et découvrent ce que pourrait contenir le prochain chapitre.","Lent recul de caméra ; laisser un détail visuel inexpliqué.","Ce n'est pas vraiment la fin, pas vrai ?"]
    ];
    const genreLabel = moodNames[state.language][mood] || moodNames[state.language].mystery;
    const sceneCount = Math.min(count, beats.length);
    const scenes = beats.slice(0, sceneCount);
    if (sceneCount >= 5) scenes[sceneCount-1] = [en?"The ending":"La conclusion", getEnding(ending), en?"Slow cinematic pull-back; fade to black.":"Lent recul cinématique, puis fondu au noir.", en?"We will remember this.":"On n'oubliera pas ce qui s'est passé."];
    const characters = state.characters.length ? state.characters : [{name:hero,role:"hero",personality:""}];
    const castHtml = characters.map(c=>`<span>${escapeHtml(c.name)} · ${escapeHtml(roleNames[state.language][c.role])}</span>`).join("");
    const sceneHtml = scenes.map((s,i)=>`<section class="scene"><h3>${en?"SCENE":"SCÈNE"} ${String(i+1).padStart(2,"0")} — ${escapeHtml(s[0])}</h3><p><strong>${en?"Action":"Action"} :</strong> ${escapeHtml(s[1])}</p><p class="camera"><strong>${en?"Camera":"Caméra"} :</strong> ${escapeHtml(s[2])}</p><p><strong>${en?"Dialogue":"Dialogue"} :</strong> “${escapeHtml(s[3])}”</p></section>`).join("");
    const premise = en ? `Original idea: ${idea}` : `Idée de départ : ${idea}`;
    const result = `<h1 class="story-title">${escapeHtml(title)}</h1><div class="story-meta"><span>${escapeHtml(genreLabel)}</span><span>${sceneCount} ${en?"scenes":"scènes"}</span><span>Roblox</span></div><div class="story-logline">${escapeHtml(premise)}<br><br>${escapeHtml(intro)}</div><h3>${en?"CHARACTERS":"PERSONNAGES"}</h3><div class="story-meta">${castHtml}</div>${sceneHtml}`;
    $("result").innerHTML = result;
    $("result").hidden = false; $("emptyState").hidden = true;
    $("copyBtn").disabled = false; $("downloadBtn").disabled = false;
    state.lastText = $("result").innerText;
    $("statusMessage").textContent = t("generated");
  }
  function applyLanguage(){
    document.documentElement.lang = state.language;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[state.language][key]) el.textContent = translations[state.language][key];
    });
    document.querySelectorAll("[data-placeholder]").forEach(el => {
      const key = el.dataset.placeholder;
      el.placeholder = t(key);
    });
    $("languageToggle").textContent = state.language === "fr" ? "EN" : "FR";
    renderCharacters();
  }
  function copyStory(){
    if (!state.lastText) return;
    const fallback = () => {
      const area = document.createElement("textarea"); area.value = state.lastText; document.body.appendChild(area);
      area.select(); document.execCommand("copy"); area.remove(); showToast(t("copied"));
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(state.lastText).then(()=>showToast(t("copied"))).catch(fallback);
    else fallback();
  }
  function downloadStory(){
    if (!state.lastText) return;
    const blob = new Blob([state.lastText], {type:"text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href=url; a.download="blockstory-scenario.txt"; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    showToast(t("downloaded"));
  }
  function saveProject(){
    const project = {idea:$("story").value,mode:state.mode,language:state.language,characters:state.characters,hero:$("heroName").value,mood:$("storyMood").value,ending:$("storyEnding").value,genre:$("genre").value,duration:$("duration").value,updatedAt:new Date().toISOString()};
    try { localStorage.setItem("blockstory-project-v1",JSON.stringify(project)); showToast(t("saved")); }
    catch(e){ showToast("Impossible de sauvegarder sur cet appareil."); }
  }
  function loadProject(){
    try {
      const raw=localStorage.getItem("blockstory-project-v1"); if(!raw) return;
      const p=JSON.parse(raw);
      $("story").value=p.idea||""; $("heroName").value=p.hero||""; $("storyMood").value=p.mood||"mystery";
      $("storyEnding").value=p.ending||"twist"; $("genre").value=p.genre||"mystery"; $("duration").value=p.duration||"medium";
      state.mode=p.mode==="guided"?"guided":"direct"; state.characters=Array.isArray(p.characters)?p.characters.slice(0,8):[];
      setMode(state.mode); renderCharacters(); $("charCount").textContent=`${$("story").value.length} / 1600`;
    } catch(e) { /* Ignore damaged local save and keep a clean workspace. */ }
  }
  function init(){
    $("directMode").addEventListener("click",()=>setMode("direct"));
    $("guidedMode").addEventListener("click",()=>setMode("guided"));
    $("addCharacter").addEventListener("click",addCharacter);
    $("characterName").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addCharacter();}});
    $("story").addEventListener("input",()=>{$("charCount").textContent=`${$("story").value.length} / 1600`;});
    $("storyForm").addEventListener("submit",e=>{e.preventDefault();generateStory();});
    $("copyBtn").addEventListener("click",copyStory);
    $("downloadBtn").addEventListener("click",downloadStory);
    $("saveProjectBtn").addEventListener("click",saveProject);
    $("languageToggle").addEventListener("click",()=>{state.language=state.language==="fr"?"en":"fr";applyLanguage();});
    setMode("direct"); applyLanguage(); loadProject();
  }
  document.addEventListener("DOMContentLoaded",init);
})();
