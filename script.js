const games = [
  { name: "إكس أو", desc: "لعبة لاعبين كلاسيكية", playable: true },
  { name: "تخمين الكلمة", desc: "خمّن الكلمة قبل انتهاء المحاولات", playable: false },
  { name: "الثعبان", desc: "كل لاعب يتحكم بثعبانه", playable: false },
  { name: "لعبة الذاكرة", desc: "طابق البطاقات المتشابهة", playable: false },
  { name: "تحدي الرياضيات", desc: "أجب أسرع من غيرك", playable: false },
  { name: "الكونكت فور", desc: "رتّب 4 قطع في صف", playable: false }
];

const gamesEl = document.getElementById("games");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const playersInput = document.getElementById("players");
const errorEl = document.getElementById("error");
const roomEl = document.getElementById("room");
const gameArea = document.getElementById("gameArea");
const gameTitle = document.getElementById("gameTitle");
const gameContent = document.getElementById("gameContent");
let selectedGame = null;

games.forEach(game => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = "<h3>" + game.name + "</h3><p>" + game.desc + "</p>";
  card.addEventListener("click", () => openModal(game));
  gamesEl.appendChild(card);
});

function openModal(game) {
  selectedGame = game;
  modalTitle.textContent = game.name;
  playersInput.value = "";
  errorEl.textContent = "";
  roomEl.textContent = "";
  modal.classList.add("open");
  playersInput.focus();
}

function closeModal() {
  modal.classList.remove("open");
}

document.getElementById("cancel").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

document.getElementById("start").addEventListener("click", () => {
  const list = playersInput.value
    .split("\n")
    .map(name => name.trim())
    .filter(name => name.length > 0);

  if (list.length < 2) {
    errorEl.textContent = "لازم تضيف مشاركين اثنين على الأقل.";
    return;
  }

  const unique = [...new Set(list)];
  closeModal();
  startGame(selectedGame, unique);
});

document.getElementById("back").addEventListener("click", () => {
  gameArea.hidden = true;
  gamesEl.hidden = false;
});

function startGame(game, players) {
  gamesEl.hidden = true;
  gameArea.hidden = false;
  gameTitle.textContent = game.name + " - المشاركون: " + players.join("، ");
  gameContent.innerHTML = "";

  if (game.playable && game.name === "إكس أو") {
    startXO(players);
  } else {
    gameContent.textContent = "هذي اللعبة قيد التطوير، وقريباً تكون جاهزة.";
  }
}

function startXO(players) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  let cells, current, over;
  const names = { X: players[0], O: players[1] };

  const statusEl = document.createElement("div");
  statusEl.className = "xo-status";
  const boardEl = document.createElement("div");
  boardEl.className = "xo-board";
  const resetBtn = document.createElement("button");
  resetBtn.className = "primary";
  resetBtn.textContent = "لعبة جديدة";
  resetBtn.addEventListener("click", init);

  gameContent.append(statusEl, boardEl, resetBtn);

  function init() {
    cells = Array(9).fill("");
    current = "X";
    over = false;
    boardEl.innerHTML = "";
    statusEl.textContent = "دور " + names.X + " (X)";
    cells.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.className = "xo-cell";
      btn.addEventListener("click", () => play(i, btn));
      boardEl.appendChild(btn);
    });
  }

  function play(i, btn) {
    if (over || cells[i]) return;
    cells[i] = current;
    btn.textContent = current;

    const winner = wins.find(([a,b,c]) => cells[a] && cells[a] === cells[b] && cells[a] === cells[c]);
    if (winner) {
      over = true;
      statusEl.textContent = "فاز " + names[current] + " 🎉";
      return;
    }
    if (cells.every(c => c)) {
      over = true;
      statusEl.textContent = "تعادل!";
      return;
    }
    current = current === "X" ? "O" : "X";
    statusEl.textContent = "دور " + names[current] + " (" + current + ")";
  }

  init();
}
