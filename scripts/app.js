// ========== UTILS ==========

  // active le bouton si le champ n'est pas vide, le désactive sinon
function syncBtnStateToField (field, btn) {
  field.addEventListener("input", () => {
    if (field.value.trim().length > 0) {
      btn.disabled = false;
    }else {
      btn.disabled = true;
   }
  })
}

  // vérifie si l'input est un format d'url valide (ex: site.com)
function urlCheck (inputValue) {
  let cleanInput = String(inputValue).trim().toLowerCase();
  const urlPattern = /^\S+(\.\S+)+$/;
  return urlPattern.test(cleanInput);
}

  // retourne une copie de liste triée dans l'ordre alphabétique
function sortAlph (list) {
  return [...list].sort((a, b) =>
    String(a).localeCompare(String(b), "fr", {sensitivity: "base"})
  )
}


    // vide et place le curseur dans le champ
function cleanAndFocusField (field) {
  field.value = "";
  field.focus();
}




// ========== GLOBAL STATE ==========

const arrBlockedValues = new Set(); // set global contenant les urls à bloquer (utilisé par le popup)
let bubbles = JSON.parse(localStorage.getItem('bubbles')) || []; // tableau des bulles persisté en localStorage
let selectedUrls = new Set(); // set des urls sélectionnées pour suppression
let editingId = null; // null = mode création, id = mode édition
let isDirty = false; // indique si des modifications ont été faites dans le popup



// ========== POPUP ==========

  // -- Variables/DOM --

const createBubbleBtn = document.querySelector(".btn--primary");
const popup = document.getElementById("popup-overlay");
const bubbleNameField = document.querySelector(".popup__input");
const addBlockField = document.querySelector(".bubble__block--field");
const addElBtn = document.querySelector(".btn--add");
const listBlockedEl = document.querySelector(".bubble__block--list");
const selectDropdownBtn = document.querySelector(".btn--select");
const selectDropdownMenu = document.querySelector(".select-dropdown__menu");
const selectAllBlockedItems = document.querySelector(".btn--select-all");
const deselectAllBlockedItems = document.querySelector(".btn--deselect-all");
const delItemsBtn = document.querySelector(".btn--del-selected");
const popupSaveBtn = document.querySelector(".btn--save");
const popupCancelBtn = document.querySelector(".btn--cancel");

// ===== POPUP UI =====

  // -- Functions --

    // afficher le popup
function openPopup () {
  popup.classList.add("open");
  bubbleNameField.focus();
}


    // fermer et réinitialiser le popup
function closeAndResetPopup () {
  popup.classList.remove("open");
  resetForm();
}


    // affiche le rendu de la liste de blocage dans le popup
function renderBlockedList (listEl, values) {
  listEl.innerHTML = ""; // réinitialise la liste (ul)
  for (const v of values) { // on boucle dans values (arrBlockedValues) pour afficher chaque url dans listEl
    const li = document.createElement("li");
    li.classList.add("block--item");
    li.textContent = v;

    listEl.appendChild(li); // ajoute le nouvel élément li comme enfant de ul (listBlockedEl)
  }
}


    // ouvre le popup avec les données de la bulle chargées (mode édition)
function fillAndOpenEditPopup (bubbleName, arr) {
  if (!editingId) return;

  bubbleNameField.value = bubbleName; // ajoute le nom de la bulle dans le champ adéquat
  renderBlockedList(listBlockedEl, sortAlph(arr));

  openPopup();
}


    // affiche ou cache le menu déroulant de sélection
function toggleSelectDropdown () {
  if (selectDropdownMenu.hasAttribute("hidden")) {
    selectDropdownMenu.removeAttribute("hidden"); // on affiche le menu dropdown
    document.addEventListener("click", closeDropdownMenuOnOutsideClick);
  }else {
    selectDropdownMenu.setAttribute("hidden", ""); // on recache le menu
    document.removeEventListener("click", closeDropdownMenuOnOutsideClick);
  }
}


    // ferme le dropdown si clic en dehors de celui-ci
function closeDropdownMenuOnOutsideClick (e) {
  if (!e.target.closest(".select-dropdown")) {
    selectDropdownMenu.setAttribute("hidden", "");
    document.removeEventListener("click", closeDropdownMenuOnOutsideClick);
  }
}


    // active ou désactive le bouton save selon isDirty et le champ nom (mode édition uniquement)
function saveBtnStateWhileEdit () {
  if (!editingId) return;

  if (!isDirty || bubbleNameField.value.trim().length < 1) {
    popupSaveBtn.disabled = true;
  }else {
    popupSaveBtn.disabled = false;
  }
}




// ===== POPUP LOGIC =====

  // -- Functions --

    // ajoute un élément (url) dans le set de blocage et actualise le rendu
function addItemToList (inputValue) {

  const cleanValue = String(inputValue).trim();
  arrBlockedValues.add(cleanValue); // ajoute l'url au set

  renderBlockedList(listBlockedEl, sortAlph(arrBlockedValues)); // render la liste triée avec le nouvel élément
}


    // supprime les urls sélectionnées de la liste de blocage
function delItemOfList () {
  if (selectedUrls.size === 0) return;

  for (const url of selectedUrls) {
    arrBlockedValues.delete(url);
  }
  selectedUrls.clear();
  delItemsBtn.disabled = true;
  renderBlockedList(listBlockedEl, sortAlph(arrBlockedValues));
  isDirty = true;
  saveBtnStateWhileEdit();
}


    // sélectionne ou désélectionne un item de la liste au clic pour suppression
function selectItemToDel (e) {
  const urlItem = e.target.closest(".block--item");
  if (!urlItem) return;

  const url = urlItem.textContent.trim();

  if (selectedUrls.has(url)) {
    selectedUrls.delete(url);
    urlItem.classList.remove("selected");
  }else {
    selectedUrls.add(url);
    urlItem.classList.add("selected");
  }

  delItemsBtn.disabled = selectedUrls.size === 0; // si size === 0 → disabled true, sinon false
}


    // sélectionne tous les items de la liste de blocage
function selectAllItemsOfBlockedList () {
const maxCount = arrBlockedValues.size;
if (selectedUrls.size === maxCount) return;

  selectedUrls.clear();
  arrBlockedValues.forEach(url => selectedUrls.add(url));

  listBlockedEl.querySelectorAll(".block--item").forEach(li => {
    li.classList.add("selected");
  })

  selectDropdownMenu.setAttribute("hidden", "");
  document.removeEventListener("click", closeDropdownMenuOnOutsideClick);
  delItemsBtn.disabled = selectedUrls.size === 0;
}


    // désélectionne tous les items de la liste de blocage
function deselectAllItemsOfBlockedList () {
  if (selectedUrls.size === 0) return;

  selectedUrls.clear();

  listBlockedEl.querySelectorAll(".block--item").forEach(li => {
    li.classList.remove("selected");
  })

  selectDropdownMenu.setAttribute("hidden", "");
  document.removeEventListener("click", closeDropdownMenuOnOutsideClick);
  delItemsBtn.disabled = true;
}


    // réinitialise entièrement le popup (champs, états, variables)
function resetForm () {
  arrBlockedValues.clear(); // vide le set des éléments bloqués
  selectedUrls.clear();

  renderBlockedList(listBlockedEl, arrBlockedValues); // render la liste sans éléments

  bubbleNameField.value = "";
  addBlockField.value = "";

  addElBtn.disabled = true;
  delItemsBtn.disabled = true;
  popupSaveBtn.disabled = true;
  
  editingId = null;
  isDirty = false;
}


    // sauvegarde une nouvelle bulle avec les données du popup
function saveBubble () {
    const bubbleName = bubbleNameField.value.trim();
    if (!bubbleName || bubbleName.length > 30) {
      return;
    }

    const bubbleData = {
      id: Date.now() + Math.random(),
      nameOfBubble: bubbleName,
      blockedEl: [...arrBlockedValues],
      state: true
    }
    bubbles.push(bubbleData);
    
    localStorage.setItem('bubbles', JSON.stringify(bubbles));
}


    // enregistre les modifications apportées à une bulle existante
function updateBubble () {
  let originalBubble = bubbles.find(el => String(el.id) === String(editingId));
  if (!originalBubble) return;

  originalBubble.nameOfBubble = bubbleNameField.value.trim(); // modifie par référence (même objet dans le tableau bubbles)
  originalBubble.blockedEl = [...arrBlockedValues];

  localStorage.setItem('bubbles', JSON.stringify(bubbles)); // sauvegarde dans localStorage pour la persistance
}


    // détermine s'il faut créer une nouvelle bulle ou mettre à jour une existante
function saveOrUpdateBubble () {
  if (!editingId) {
    saveBubble();
    // Mode création → ajouter une nouvelle bulle au tableau
  }else {
    updateBubble();
    // Mode édition → modifier la bulle existante
  }
  
  bubbleListRender(); // render les bulles
  closeAndResetPopup(); // ferme et reset le popup
}


    // valide et ajoute l'url saisie dans la liste de blocage
function handleAddItemToList () {
  const inputValue = addBlockField.value.trim(); // récupère le contenu du champ au click

  if (!urlCheck(inputValue) || inputValue.length > 2083) {
    addBlockField.focus();
    addBlockField.select();
    return;
  }

  addItemToList(inputValue); // ajoute l'url à la liste si valide
  cleanAndFocusField(addBlockField);

  isDirty = true;
  saveBtnStateWhileEdit();
}


    // marque le formulaire comme modifié quand le nom de bulle change (mode édition)
function handleBubbleNameInput () {
  if (!editingId) return;

  isDirty = true;
  saveBtnStateWhileEdit();
}


    // soumet le champ url à l'appui de la touche Entrée
function submitAddBlockFieldOnEnter (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    handleAddItemToList();
  }
}



  // -- POPUP Event Listeners & calls --

createBubbleBtn.addEventListener("click", openPopup);
addElBtn.addEventListener("click", handleAddItemToList);
listBlockedEl.addEventListener("click", selectItemToDel);
listBlockedEl.addEventListener("mousedown", e => {if (e.detail > 1) e.preventDefault(); }); // empêche la sélection de texte au double-clic
selectDropdownBtn.addEventListener("click", toggleSelectDropdown);
selectAllBlockedItems.addEventListener("click", selectAllItemsOfBlockedList);
deselectAllBlockedItems.addEventListener("click", deselectAllItemsOfBlockedList);
delItemsBtn.addEventListener("click", delItemOfList);
popupSaveBtn.addEventListener("click", saveOrUpdateBubble);
popupCancelBtn.addEventListener("click", closeAndResetPopup);
bubbleNameField.addEventListener("input", handleBubbleNameInput);
addBlockField.addEventListener("keydown", submitAddBlockFieldOnEnter);

syncBtnStateToField(bubbleNameField, popupSaveBtn);
syncBtnStateToField(addBlockField, addElBtn);




// ========== APP ==========

  // -- Variables & DOM --

const bubblesList = document.querySelector(".bubbles-list");

// ===== APP BUBBLES UI =====

  // -- Functions --

    // crée et retourne une div (row) représentant une bulle avec son id
function renderBubbleRow (bubble) {
  const row = document.createElement("div"); // création d'une div pour y ajouter les éléments de la bulle
  row.classList.add("bubble-row");
  row.dataset.id = bubble.id;

  return row;
}


    // remplit la row avec les éléments visuels (nom, compteur, toggle, suppression)
function fillBubble (row, bubble) {
  const bubbleNameBtn = document.createElement("button");
  bubbleNameBtn.type = "button";
  bubbleNameBtn.classList.add("bubble__name");
  bubbleNameBtn.textContent = bubble.nameOfBubble;

  const bubbleCount = document.createElement("span");
  bubbleCount.classList.add("bubble__count");
  bubbleCount.textContent = bubble.blockedEl.length < 2
    ? `${bubble.blockedEl.length} élément`
    : `${bubble.blockedEl.length} éléments`;

  const bubbleRowElements = document.createElement("div");
  bubbleRowElements.classList.add("bubble-list__row-elements");
  bubbleRowElements.append(bubbleNameBtn, bubbleCount);


  const bubbleToggleState = document.createElement("button");
  bubbleToggleState.type = "button";
  bubbleToggleState.classList.add("bubble__toggle-btn");
  if (bubble.state) {
    bubbleToggleState.classList.add("active");
  } 
  const knobToggle = document.createElement("div");
  knobToggle.classList.add("knob");
  const toggleBtnLabel = document.createElement("span");
  toggleBtnLabel.classList.add("bubble__toggle-label");
  toggleBtnLabel.textContent = bubble.state ? "On" : "Off";

  bubbleToggleState.append(knobToggle, toggleBtnLabel);

  const bubbleDel = document.createElement("button");
  bubbleDel.type = "button";
  bubbleDel.classList.add("bubble__del");
  bubbleDel.textContent = ("🗑️");

  const bubbleRowActions = document.createElement("div");
  bubbleRowActions.classList.add("bubble-list__row-actions");
  bubbleRowActions.append(bubbleToggleState, bubbleDel);

  row.append(bubbleRowElements, bubbleRowActions);
}


    // render l'ensemble des bulles dans la liste principale
function bubbleListRender () {
  bubblesList.innerHTML = ""; // réinitialise la liste de bulles

  for (const bubble of bubbles) { // on boucle dans bubbles objet par objet
    const row = renderBubbleRow(bubble); // crée la div/row avec class et id
    fillBubble(row, bubble); // ajoute les visuels (btns, knob, span) dans la row
    bubblesList.appendChild(row); // ajoute la row dans bubblesList
  }
}




// ===== APP BUBBLE LOGIC =====

  // -- Functions --

    // charge les données d'une bulle existante dans le popup pour édition
function bubbleEditLoadData (id) {
  const originalBubble = bubbles.find(el => String(el.id) === String(editingId)); // pour chaque [el] on vérifie si [el.id] est [===] à [id], renvoi vers la ref original ou undefined si rien trouvé
  if (!originalBubble) return;

  arrBlockedValues.clear(); // vide le set global avant d'y charger les urls de la bulle
  originalBubble.blockedEl.forEach(v => arrBlockedValues.add(v)); // remplit le set avec les urls de la bulle sélectionnée

  fillAndOpenEditPopup(originalBubble.nameOfBubble, arrBlockedValues);
}


    // active ou désactive une bulle via le toggle On/Off
function toggleIsActive (toggleBtn, bubbleTarget) {
  
  const isActive = toggleBtn.classList.toggle("active"); // ajoute "active" si absent (true), l'enlève si présent (false)
  bubbleTarget.state = isActive;
  toggleBtn.setAttribute('aria-pressed', isActive); // setAttribute convertit le bool en string ("true"/"false")

  const label = toggleBtn.querySelector(".bubble__toggle-label"); // recherche restreinte à l'intérieur du toggle
  label.textContent = isActive ? "On" : "Off";

  localStorage.setItem('bubbles', JSON.stringify(bubbles));
}


    // supprime une bulle après confirmation de l'utilisateur
function bubbleDel (e) {
  const delBtn = e.target.closest(".bubble__del");
  if (!delBtn) return;

  const rowVerifId = e.target.closest(".bubble-row[data-id]");
  if (!rowVerifId) return;
  
  const targetId = rowVerifId.dataset.id;

  if (confirm("Supprimer la bulle définitivement ?")) {
    bubbles = bubbles.filter(el => String(el.id) !== String(targetId)); // pour chaque [el] on vérifie si [el.id] est [!==] à [targetId]
    localStorage.setItem('bubbles', JSON.stringify(bubbles));

    bubbleListRender();
  }
}


    // handler : identifie la bulle cliquée et lance le chargement en mode édition
function handleBubbleEditLoadData (e) {
  if (!e.target.classList.contains("bubble__name")) return; // on vérifie que c'est bien le bouton nom qui a été cliqué

  const targetBubble = e.target.closest(".bubble-row"); // remonte au parent bubble-row
  if (!targetBubble) return;

  const id = targetBubble.dataset.id; // récupère l'id de la bulle
  editingId = id; // passe en mode édition avec cet id

  bubbleEditLoadData(editingId);
}


    // handler : identifie le toggle cliqué et bascule l'état de la bulle correspondante
function handleToggleIsActive (e) {
  const targetToggle = e.target.closest(".bubble__toggle-btn");
  if (!targetToggle) return;

  const bubbleOfToggle = e.target.closest(".bubble-row");
  if (!bubbleOfToggle) return;

  const id = bubbleOfToggle.dataset.id;

  const bubbleTarget = bubbles.find(el => String(el.id) === String(id)); // recherche la bulle par id
  if (!bubbleTarget) return;

  toggleIsActive(targetToggle, bubbleTarget);
}



  // -- APP Event Listeners & calls --

bubbleListRender(); // render les bulles au chargement de la page
bubblesList.addEventListener("click", handleBubbleEditLoadData);
bubblesList.addEventListener("click", bubbleDel);
bubblesList.addEventListener("click", handleToggleIsActive);
