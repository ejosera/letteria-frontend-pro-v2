// ===== DEV MODE =====
const DEV_MODE = false; // ← set to false for normal gameplay

// ===== DOM ELEMENTS =====
const input = document.getElementById("wordInput");
const button = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");

// ===== GAME CONSTANTS =====
const MAX_ATTEMPTS = 4;
const STORAGE_KEY = "letteria-daily-state";

// ===== DATE HELPERS =====
function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function updateSubmitButton() {
  if (!DEV_MODE && gameState.attemptsLeft <= 0) {
    button.disabled = true;
    button.textContent = "No quedan intentos";
  } else {
    button.disabled = false;
    button.textContent = "Calcula el valor";
  }
}



// ===== GAME STATE =====
function loadGameState() {
  const today = getTodayDate();
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return {
      date: today,
      attemptsLeft: MAX_ATTEMPTS,
      bestScore: 0
    };
  }

  const state = JSON.parse(saved);

  if (state.date !== today) {
    return {
      date: today,
      attemptsLeft: MAX_ATTEMPTS,
      bestScore: 0
    };
  }

  return state;
}

function saveGameState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let gameState;

// ===== UI HELPERS =====
function updateGameStatus() {
  const attemptsEl = document.getElementById("attemptsLeft");
  const bestScoreEl = document.getElementById("bestScore");

  if (!attemptsEl || !bestScoreEl) {
    console.warn("Game status elements not found in DOM");
    return;
  }

  attemptsEl.textContent = gameState.attemptsLeft;
  bestScoreEl.textContent = gameState.bestScore;
}

// ===== LETTER GRID =====
function renderLetterValues(letterValues, usedLetters = []) {
  const container = document.getElementById("letterValues");
  container.innerHTML = "";

  const usedSet = new Set(usedLetters);

  Object.entries(letterValues).forEach(([letter, value]) => {
    const tile = document.createElement("div");
    tile.className = "letter-tile";

    if (usedSet.has(letter)) {
      tile.classList.add("used-letter");
    }

    tile.textContent = `${letter}: ${value}`;
    container.appendChild(tile);
  });
}

// ===== BACKEND CALLS =====
async function loadDailyLetterValues() {
  try {
    const response = await fetch(
      "https://fa-letteria-backend-pro2.azurewebsites.net/api/dailyletters"
    );

    const data = await response.json();

    if (data.letterValues) {
      renderLetterValues(data.letterValues);
    }
  } catch (error) {
    console.error("Could not load daily letter values");
  }
}

// ===== MAIN APP =====
document.addEventListener("DOMContentLoaded", () => {
  if (DEV_MODE) {
  document.getElementById("devModeLabel").textContent =
    "⚠️ Developer mode enabled (attempts unlimited)";
}

  // Initialize state AFTER DOM is ready
  gameState = loadGameState();


updateGameStatus();
updateSubmitButton();

  loadDailyLetterValues();
  // Force uppercase while typing
input.addEventListener("input", () => {
  input.value = input.value.toUpperCase();
});


  button.addEventListener("click", async () => {
    const word = input.value.trim().toUpperCase();

if (!DEV_MODE && gameState.attemptsLeft <= 0) {
  resultDiv.textContent = "No attempts left for today 😕";
  resultDiv.style.color = "red";
  return;
}


    if (!word) {
      resultDiv.textContent = "Please enter a word";
      resultDiv.style.color = "red";
      return;
    }

    resultDiv.textContent = "Calculating...";
    resultDiv.style.color = "black";

    try {
      const response = await fetch(
        "https://fa-letteria-backend-pro2.azurewebsites.net/api/calculatescore",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ word })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        resultDiv.textContent = data.error || "Error calculating score";
        resultDiv.style.color = "red";
        return;
      }

      resultDiv.textContent = `Score: ${data.score}`;
      resultDiv.style.color = "green";




      

      if (data.letterValues && data.word) {
        renderLetterValues(
          data.letterValues,
          data.word.split("")
        );
      }

      // Update game state
     if (!DEV_MODE) {
  gameState.attemptsLeft--;
}

      if (data.score > gameState.bestScore) {
        gameState.bestScore = data.score;
      }

      const shareContainer = document.getElementById("shareContainer");
      const whatsappShare = document.getElementById("whatsappShare");

      const message = `Mi mejor puntuación de hoy ha sido ${gameState.bestScore} puntos en https://letteria.es/ 🎮`;

      const whatsappUrl =
        "https://wa.me/?text=" + encodeURIComponent(message);

      whatsappShare.href = whatsappUrl;
      shareContainer.style.display = "block";

      saveGameState(gameState);
      updateGameStatus();
      updateSubmitButton();


    } catch (error) {
      resultDiv.textContent = "Backend not reachable";
      resultDiv.style.color = "red";
    }
  });
});