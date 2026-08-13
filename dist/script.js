const activities = [
  { name: "Room Remix", type: "home", icon: "🎧", time: "8 min", color: "#ff756d", text: "Pick three songs and invent one ridiculous dance move for each chorus." },
  { name: "Pillow Path", type: "home", icon: "🛋️", time: "10 min", color: "#a896ff", text: "Build a safe trail around the room and cross it without touching the floor." },
  { name: "Sock Shot", type: "home", icon: "🧦", time: "7 min", color: "#68c8ff", text: "Roll up clean socks and toss them into a basket. Step back after every score." },
  { name: "Mirror Mode", type: "home", icon: "🪞", time: "5 min", color: "#ffd35c", text: "Copy a partner’s slow, silly moves like you’re their reflection." },
  { name: "Floor Is Lava", type: "home", icon: "🌋", time: "10 min", color: "#ff8e55", text: "Choose safe landing spots and travel across the room without touching the lava." },
  { name: "Animal Upgrade", type: "home", icon: "🦀", time: "6 min", color: "#79dbc2", text: "Cross the room like a crab, frog, bear, then invent your own creature." },
  { name: "Freeze Frame", type: "home", icon: "🧊", time: "8 min", color: "#76d7f3", text: "Dance while music plays. Freeze in the weirdest pose when it stops." },
  { name: "Laundry Level-Up", type: "home", icon: "👕", time: "10 min", color: "#f3a7d1", text: "Race the clock to sort, carry, and put away a basket of clean clothes." },
  { name: "Hallway Heist", type: "home", icon: "🥷", time: "7 min", color: "#b7a8ff", text: "Sneak from room to room in slow motion without making a sound." },
  { name: "Balloon Boss", type: "home", icon: "🎈", time: "9 min", color: "#ff8077", text: "Keep a balloon off the floor using elbows, knees, and your head." },
  { name: "Beat the Ad", type: "home", icon: "📺", time: "3 min", color: "#dfff00", text: "During a video break, move until the show returns. You choose how." },
  { name: "Stair Quest", type: "home", icon: "🪜", time: "6 min", color: "#f9be58", text: "Walk safely up and down the stairs, changing your tempo each trip." },
  { name: "Clean-Up Combo", type: "home", icon: "🧹", time: "12 min", color: "#6dd7c5", text: "Put on one album and power-clean one room before it ends." },
  { name: "Shadow Boxer", type: "home", icon: "👤", time: "5 min", color: "#8eb8ff", text: "Punch the air in slow-motion combos. No target, no contact, just flow." },
  { name: "Dice Moves", type: "home", icon: "🎲", time: "8 min", color: "#ff9b72", text: "Roll a die. Do that many jumps, spins, reaches, or moves you invent." },
  { name: "Secret Stretch", type: "home", icon: "🕵️", time: "5 min", color: "#d1c7ff", text: "Stretch into letter shapes and make someone guess the secret word." },
  { name: "Chalk Quest", type: "outside", icon: "🖍️", time: "15 min", color: "#69caff", text: "Draw a path with turns, hops, spins, and bonus zones, then complete it." },
  { name: "Nature Loot", type: "outside", icon: "🍂", time: "15 min", color: "#76d294", text: "Find five colors, four textures, three sounds, two shapes, and one surprise." },
  { name: "Shadow Tag", type: "outside", icon: "☀️", time: "10 min", color: "#ffcf57", text: "Try to step on a friend’s shadow while protecting your own." },
  { name: "Puddle Patrol", type: "outside", icon: "💦", time: "10 min", color: "#65cfff", text: "Find the best puddles and test different jumps. Dress for getting splashy." },
  { name: "Sidewalk Safari", type: "outside", icon: "🔎", time: "20 min", color: "#a5dd72", text: "Walk your block and spot tiny worlds: bugs, cracks, plants, and patterns." },
  { name: "Cloud Chase", type: "outside", icon: "☁️", time: "12 min", color: "#a7dfff", text: "Walk until you find a cloud shaped like an object, creature, or character." },
  { name: "Photo Mission", type: "outside", icon: "📸", time: "15 min", color: "#f4a6cf", text: "Take photos of five cool textures. Move fast between every discovery." },
  { name: "Parkour Lite", type: "outside", icon: "🧱", time: "10 min", color: "#ff8a68", text: "Step over lines, weave around trees, and balance on safe low edges." },
  { name: "Wind Race", type: "outside", icon: "🍃", time: "8 min", color: "#71dec4", text: "Drop a leaf, then race it as the wind carries it along the ground." },
  { name: "Tiny Hike", type: "outside", icon: "🥾", time: "20 min", color: "#c7a56c", text: "Choose a place you’ve never walked to nearby and make it an expedition." },
  { name: "Color Dash", type: "outside", icon: "🌈", time: "10 min", color: "#f783a7", text: "Call a color, then speed-walk to something that matches. Repeat." },
  { name: "Sound Map", type: "outside", icon: "🎤", time: "12 min", color: "#a996ff", text: "Walk, stop, and map every sound you hear with symbols or doodles." },
  { name: "Stick Wizard", type: "outside", icon: "🪄", time: "15 min", color: "#9bd66f", text: "Find a fallen stick and invent five magic moves and their powers." },
  { name: "Bubble Hunt", type: "outside", icon: "🫧", time: "8 min", color: "#87d9ef", text: "Chase and pop bubbles using a different body part each round." },
  { name: "Moon Walk", type: "outside", icon: "🌙", time: "15 min", color: "#8f8eea", text: "Take an evening walk and move like gravity has been turned way down." },
  { name: "Neighborhood NPC", type: "outside", icon: "🕹️", time: "15 min", color: "#dfff00", text: "Walk like a video-game character and collect imaginary power-ups you pass." }
];

const grid = document.querySelector("#card-grid");
const dialog = document.querySelector("#draw-dialog");
const completionDialog = document.querySelector("#completion-dialog");
const stage = document.querySelector("#draw-stage");
const toast = document.querySelector("#toast");
const STORAGE_KEY = "moveYourWayCollectionV1";
const defaultProgress = { saved: [], active: null, completed: {} };
let progress = loadProgress();
let lastDraw = -1;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && Array.isArray(saved.saved) ? { ...defaultProgress, ...saved } : { ...defaultProgress };
  } catch { return { ...defaultProgress }; }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  renderProgress();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 3000);
}

function cardMarkup(activity, index, button = true) {
  const tag = button ? "button" : "article";
  const label = button ? ` aria-label="Choose ${activity.name}" data-card="${index}"` : "";
  return `<${tag} class="move-card"${label}>
    <span class="move-visual" style="--card-color:${activity.color}">
      <span class="card-id">MYW–${String(index + 1).padStart(2, "0")}</span>
      <span class="card-type">${activity.type === "home" ? "At home" : "Outside"}</span>
      <span class="move-emoji" aria-hidden="true">${activity.icon}</span>
    </span>
    <span class="move-info">
      <h3>${activity.name}</h3>
      <p>${activity.text}</p>
      <span class="move-time"><span>⏱ ${activity.time}</span><i aria-hidden="true">↗</i></span>
    </span>
  </${tag}>`;
}

function render(filter = "all") {
  grid.innerHTML = activities.map((activity, index) => ({ activity, index }))
    .filter(({ activity }) => filter === "all" || activity.type === filter)
    .map(({ activity, index }) => cardMarkup(activity, index)).join("");
}

function showCard(index) {
  lastDraw = index;
  stage.innerHTML = cardMarkup(activities[index], index, false);
  updateSaveButton();
}

function randomCard() {
  let index;
  do { index = Math.floor(Math.random() * activities.length); } while (index === lastDraw && activities.length > 1);
  showCard(index);
}

function openDraw(index) {
  if (Number.isInteger(index)) showCard(index); else randomCard();
  if (!dialog.open) dialog.showModal();
}

function updateSaveButton() {
  const saved = progress.saved.includes(lastDraw);
  const button = document.querySelector("#save-card");
  button.textContent = saved ? "✓ Saved to my deck" : "+ Add to my deck";
  button.classList.toggle("is-saved", saved);
}

function toggleSaved(index) {
  const position = progress.saved.indexOf(index);
  if (position >= 0) {
    progress.saved.splice(position, 1);
    showToast("Card removed from your deck.");
  } else {
    progress.saved.push(index);
    showToast(`${activities[index].name} added to your deck!`);
  }
  saveProgress();
  updateSaveButton();
}

function startActivity(index) {
  if (!progress.saved.includes(index)) progress.saved.push(index);
  progress.active = index;
  saveProgress();
  dialog.close();
  document.querySelector("#active-quest").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Quest started. Come back when you finish! ⚡");
}

function renderProgress() {
  const total = Object.values(progress.completed).reduce((sum, count) => sum + count, 0);
  const unique = Object.keys(progress.completed).filter(index => progress.completed[index] > 0).length;
  document.querySelector("#nav-deck-count").textContent = progress.saved.length;
  document.querySelector("#saved-stat").textContent = progress.saved.length;
  document.querySelector("#completed-stat").textContent = total;
  document.querySelector("#unique-stat").textContent = unique;

  const activeSection = document.querySelector("#active-quest");
  if (Number.isInteger(progress.active) && activities[progress.active]) {
    const activity = activities[progress.active];
    activeSection.hidden = false;
    document.querySelector("#active-icon").textContent = activity.icon;
    document.querySelector("#active-icon").style.setProperty("--active-color", activity.color);
    document.querySelector("#active-meta").textContent = `${activity.type === "home" ? "At home" : "Outside"} · ${activity.time}`;
    document.querySelector("#active-title").textContent = activity.name;
    document.querySelector("#active-description").textContent = activity.text;
  } else {
    activeSection.hidden = true;
  }

  const empty = document.querySelector("#deck-empty");
  const collection = document.querySelector("#collection-grid");
  empty.hidden = progress.saved.length > 0;
  collection.innerHTML = progress.saved.map(index => {
    const count = progress.completed[index] || 0;
    return `<div class="collection-item">
      ${cardMarkup(activities[index], index)}
      <button class="remove-card" data-remove-card="${index}" aria-label="Remove ${activities[index].name} from your deck">×</button>
      ${count ? `<span class="completion-badge">DONE${count > 1 ? `<br>×${count}` : ""}</span>` : ""}
    </div>`;
  }).join("");
}

document.querySelector("#all-count").textContent = activities.length;
document.querySelector("#home-count").textContent = activities.filter(a => a.type === "home").length;
document.querySelector("#outside-count").textContent = activities.filter(a => a.type === "outside").length;

document.querySelectorAll("[data-open-draw]").forEach(button => button.addEventListener("click", () => openDraw()));
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  render(button.dataset.filter);
}));
grid.addEventListener("click", event => {
  const card = event.target.closest("[data-card]");
  if (card) openDraw(Number(card.dataset.card));
});
document.querySelector("#redraw").addEventListener("click", randomCard);
document.querySelector("#save-card").addEventListener("click", () => toggleSaved(lastDraw));
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
document.querySelector("#done").addEventListener("click", () => startActivity(lastDraw));
document.querySelector("#finish-activity").addEventListener("click", () => {
  if (!Number.isInteger(progress.active)) return;
  const finished = progress.active;
  progress.completed[finished] = (progress.completed[finished] || 0) + 1;
  progress.active = null;
  saveProgress();
  const total = Object.values(progress.completed).reduce((sum, count) => sum + count, 0);
  document.querySelector("#completion-copy").textContent = `${activities[finished].name} is officially stamped complete and saved in your collection.`;
  document.querySelector("#completion-total").textContent = total;
  completionDialog.showModal();
});
document.querySelector("#switch-activity").addEventListener("click", () => openDraw());
document.querySelector("#complete-close").addEventListener("click", () => {
  completionDialog.close();
  document.querySelector("#my-deck").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#complete-draw").addEventListener("click", () => {
  completionDialog.close();
  openDraw();
});
document.querySelector("#collection-grid").addEventListener("click", event => {
  const remove = event.target.closest("[data-remove-card]");
  if (remove) {
    event.stopPropagation();
    toggleSaved(Number(remove.dataset.removeCard));
    return;
  }
  const card = event.target.closest("[data-card]");
  if (card) openDraw(Number(card.dataset.card));
});
dialog.addEventListener("click", event => {
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

render();
renderProgress();
