let tries = 6;
let wordList = ["el salvador", "costa rica", "puerto rico"];
let wordToGuess = randomWord();
let currentSolution = [];
let wrongLetters = [];

const wordDisplay = document.getElementById("word");
const keyboardDiv = document.getElementById("keyboard");
const messageDisplay = document.getElementById("message");
const triesDisplay = document.getElementById("tries");

// new array
// //for (let i = 0; i < wordToGuess.length; i++) {
//   if (wordToGuess[i] === " ") {
//     currentSolution.push(" "); // real spaces
//   } else {
//     currentSolution.push("_"); // hidden letters
//   }
// }

currentSolution = wordToGuess.split("").map((letter) => {
  if (letter === " ") {
    return " ";
  } else {
    return "_";
  }
});

// Mostrar palabra inicial y corazones
wordDisplay.innerText = getWordInOrder();
reduceHearts();

function randomWord() {
  const randomValue = wordList[Math.floor(Math.random() * wordList.length)];
  return randomValue;
}

// spaces
function getWordInOrder() {
  return currentSolution.join(" ");

  //otra opcion como la de arriba
  //   let display = "";
  //   for (let letter of currentSolution) {
  //     display += letter + " ";
  //   }
  //   return display;
}

function reduceHearts() {
  triesDisplay.innerText = "❤️".repeat(tries);
}

function guess(letter) {
  //que no haga nada si ya se adivino bien o mal o si se acabaron los intentos
  if (
    wrongLetters.includes(letter) ||
    currentSolution.includes(letter) ||
    tries === 0 ||
    !currentSolution.includes("_")
  ) {
    return;
  }

  if (wordToGuess.includes(letter)) {
    // busca todas las posiciones donde aparece esa letraa
    for (const i in wordToGuess) {
      if (wordToGuess[i] === letter) {
        currentSolution[i] = letter;
      }
    }
    wordDisplay.innerText = getWordInOrder();
  } else {
    wrongLetters.push(letter);
    tries--;
    reduceHearts();
  }

  console.log("guess", letter);
  console.log("wrong", wrongLetters);
  console.log("tries", tries);
  console.log("currentSolution", currentSolution);

  if (tries === 0) {
    messageDisplay.innerText = `😞 You lost, the word was: ${wordToGuess} Wrong letters: ${wrongLetters.join(
      ", "
    )}`;
  } else if (currentSolution.includes("_")) {
    messageDisplay.innerText = `Still not over! Wrong letters: ${wrongLetters.join(
      ", "
    )}`;
  } else {
    messageDisplay.innerText = "🏆 YOU WON!";
    //for (const element of keyboardDiv.children) {
    //   element.disabled = true;
    // }
    // document.onkeydown = null;
  }

  const btn = document.querySelector(`[data-key="${letter}"]`);
  btn.disabled = true;
}

// virtual keyboard
const alphabet = "abcdefghijklmnopqrstuvwxyz";
for (let letter of alphabet) {
  const btn = document.createElement("button");
  btn.textContent = letter;
  btn.classList.add("key");
  btn.dataset["key"] = letter;
  keyboardDiv.appendChild(btn);
  // btn.onclick = () => guess(letter);
  btn.addEventListener("click", () => {
    guess(letter);
  });
}

// real keyboard
document.onkeydown = function (event) {
  guess(event.key);
};
