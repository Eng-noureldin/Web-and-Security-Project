import {
  validate as validateCaesar,
  encrypt as encryptCaesar,
  decrypt as decryptCaesar,
  steps as stepsCaesar
} from "./caesar.js";

import {
  validate as validateVigenere,
  encrypt as encryptVigenere,
  decrypt as decryptVigenere,
  steps as stepsVigenere
} from "./vigenere.js";

function isEnglishLetter(ch) {
  return (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z");
}

function showError(errorBox, message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function clearError(errorBox) {
  errorBox.textContent = "";
  errorBox.hidden = true;
}

function renderStepsTable(tbody, stepRows, isVigenere) {
  tbody.innerHTML = "";

  for (let i = 0; i < stepRows.length; i++) {
    const item = stepRows[i];
    const tr = document.createElement("tr");

    if (isVigenere) {
      tr.innerHTML =
        "<td>" + item.step + "</td>" +
        "<td>" + item.char + "</td>" +
        "<td>" + item.inputIndex + "</td>" +
        "<td>" + (item.keyChar || "-") + "</td>" +
        "<td>" + item.shift + "</td>" +
        "<td>" + item.resultIndex + "</td>" +
        "<td>" + item.outputChar + "</td>";
    } else {
      tr.innerHTML =
        "<td>" + item.step + "</td>" +
        "<td>" + item.char + "</td>" +
        "<td>" + item.inputIndex + "</td>" +
        "<td>" + item.shift + "</td>" +
        "<td>" + item.resultIndex + "</td>" +
        "<td>" + item.outputChar + "</td>";
    }

    tbody.appendChild(tr);
  }
}

function buildRepeatingKeyStream(text, stepRows) {
  let plainLine = "";
  let keyLine = "";
  let letterIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    plainLine += ch;

    if (isEnglishLetter(ch)) {
      if (stepRows[letterIndex]) {
        keyLine += stepRows[letterIndex].keyChar;
      } else {
        keyLine += "-";
      }
      letterIndex++;
    } else if (ch === " ") {
      keyLine += " ";
    } else {
      keyLine += ".";
    }
  }

  return "Text: " + plainLine + "\nKey : " + keyLine;
}

function initCaesarPage() {
  const textInput = document.getElementById("caesar-text");
  const keyInput = document.getElementById("caesar-key");
  const counter = document.getElementById("caesar-counter");
  const encryptBtn = document.getElementById("caesar-encrypt");
  const decryptBtn = document.getElementById("caesar-decrypt");
  const clearBtn = document.getElementById("caesar-clear");
  const errorBox = document.getElementById("caesar-error");
  const outputBox = document.getElementById("caesar-output");
  const stepsBody = document.getElementById("caesar-steps");

  if (!textInput || !keyInput || !encryptBtn || !decryptBtn || !clearBtn) {
    return;
  }

  function updateCounter() {
    if (counter) {
      counter.textContent = "Characters: " + textInput.value.length;
    }
  }

  function runCaesar(mode) {
    clearError(errorBox);

    const text = textInput.value;
    const rawKey = keyInput.value.trim();

    if (rawKey === "") {
      showError(errorBox, "Invalid key. Enter an integer between 0 and 25.");
      return;
    }

    const key = Number(rawKey);
    const check = validateCaesar(text, key);

    if (!check.valid) {
      showError(errorBox, check.error);
      return;
    }

    let resultText = "";
    if (mode === "encrypt") {
      resultText = encryptCaesar(text, key);
    } else {
      resultText = decryptCaesar(text, key);
    }

    const stepRows = stepsCaesar(text, key, mode);
    outputBox.textContent = resultText;
    renderStepsTable(stepsBody, stepRows, false);
  }

  textInput.addEventListener("input", updateCounter);
  encryptBtn.addEventListener("click", function () {
    runCaesar("encrypt");
  });
  decryptBtn.addEventListener("click", function () {
    runCaesar("decrypt");
  });
  clearBtn.addEventListener("click", function () {
    textInput.value = "";
    keyInput.value = "3";
    outputBox.textContent = "";
    stepsBody.innerHTML = "";
    clearError(errorBox);
    updateCounter();
    textInput.focus();
  });

  updateCounter();
}

function initVigenerePage() {
  const textInput = document.getElementById("vigenere-text");
  const keyInput = document.getElementById("vigenere-key");
  const counter = document.getElementById("vigenere-counter");
  const encryptBtn = document.getElementById("vigenere-encrypt");
  const decryptBtn = document.getElementById("vigenere-decrypt");
  const clearBtn = document.getElementById("vigenere-clear");
  const errorBox = document.getElementById("vigenere-error");
  const outputBox = document.getElementById("vigenere-output");
  const keyStreamBox = document.getElementById("vigenere-key-stream");
  const stepsBody = document.getElementById("vigenere-steps");

  if (!textInput || !keyInput || !encryptBtn || !decryptBtn || !clearBtn) {
    return;
  }

  function updateCounter() {
    if (counter) {
      counter.textContent = "Characters: " + textInput.value.length;
    }
  }

  function runVigenere(mode) {
    clearError(errorBox);

    const text = textInput.value;
    const key = keyInput.value.trim();
    const check = validateVigenere(text, key);

    if (!check.valid) {
      showError(errorBox, check.error);
      return;
    }

    let resultText = "";
    if (mode === "encrypt") {
      resultText = encryptVigenere(text, key);
    } else {
      resultText = decryptVigenere(text, key);
    }

    const stepRows = stepsVigenere(text, key, mode);
    outputBox.textContent = resultText;

    if (keyStreamBox) {
      keyStreamBox.textContent = buildRepeatingKeyStream(text, stepRows);
    }

    renderStepsTable(stepsBody, stepRows, true);
  }

  textInput.addEventListener("input", updateCounter);
  encryptBtn.addEventListener("click", function () {
    runVigenere("encrypt");
  });
  decryptBtn.addEventListener("click", function () {
    runVigenere("decrypt");
  });
  clearBtn.addEventListener("click", function () {
    textInput.value = "";
    keyInput.value = "";
    outputBox.textContent = "";
    if (keyStreamBox) {
      keyStreamBox.textContent = "";
    }
    stepsBody.innerHTML = "";
    clearError(errorBox);
    updateCounter();
    textInput.focus();
  });

  updateCounter();
}

document.addEventListener("DOMContentLoaded", function () {
  initCaesarPage();
  initVigenerePage();
});