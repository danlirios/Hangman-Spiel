let tries = 6;
let wordList = ["spanien", "italien", "honduras", "guatemala", "uruguay"];
let wordToGuess = "";
let guessedLetters = [];
let wrongLetters = [];
const triesDisplay = document.getElementById("tries");
const wordDisplay = document.getElementById("word");
const wrongDisplay = document.getElementById("wrongLetters");
const messageDisplay = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const keyboardDiv = document.getElementById("keyboard");
// === Wählt ein zufälliges Wort ===
function randomWord() {
  const randomIndex = Math.floor(Math.random() * wordList.length);
  return wordList[randomIndex];
}
// === Aktualisiert die Anzeige ===
function updateDisplay() {
  triesDisplay.textContent = "Versuche: " + "❤️".repeat(tries);
  let display = "";
  for (let letter of wordToGuess) {
    if (guessedLetters.includes(letter)) {
      display += letter + " ";
    } else {
      display += "_ ";
    }
  }
  wordDisplay.textContent = display;
  wrongDisplay.textContent = "Falsche Buchstaben: " + wrongLetters.join(", ");
}
// === Prüft den Buchstaben ===
function guess(letter) {
  letter = letter.toLowerCase();
  // Wenn Buchstabe schon geraten wurde → nichts machen
  if (guessedLetters.includes(letter) || wrongLetters.includes(letter)) {
    return;
  }
  if (wordToGuess.includes(letter)) {
    guessedLetters.push(letter);
  } else {
    wrongLetters.push(letter);
    tries--;
  }
  updateDisplay();
  checkGameEnd();
}
// === Prüft ob gewonnen oder verloren ===
function checkGameEnd() {
  const allGuessed = wordToGuess
    .split("")
    .every((l) => guessedLetters.includes(l));
  if (allGuessed) {
    messageDisplay.textContent = "✨ GEWONNEN!";
    disableKeyboard();
  } else if (tries <= 0) {
    messageDisplay.textContent = "💀 Verloren! Das Wort war: " + wordToGuess;
    disableKeyboard();
  }
}
// === Erstellt das Onscreen-Keyboard ===
function createKeyboard() {
  keyboardDiv.innerHTML = ""; // vorher leeren
  const letters = "abcdefghijklmnopqrstuvwxyz";
  for (let letter of letters) {
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.addEventListener("click", () => guess(letter));
    keyboardDiv.appendChild(btn);
  }
}
// === Deaktiviert alle Buttons nach Spielende ===
function disableKeyboard() {
  const buttons = keyboardDiv.querySelectorAll("button");
  buttons.forEach((btn) => (btn.disabled = true));
}
// === Startet das Spiel neu ===
function startGame() {
  tries = 6;
  guessedLetters = [];
  wrongLetters = [];
  messageDisplay.textContent = "";
  wordToGuess = randomWord();
  createKeyboard();
  updateDisplay();
  console.log("Das Wort zum Raten ist:", wordToGuess); // Nur für Test
}
// === Klick auf den Neustart-Button ===
restartBtn.addEventListener("click", startGame);
// === Spiel startet automatisch beim Laden ===
startGame();
