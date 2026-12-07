import {
  encrypt as encryptCaesar,
  decrypt as decryptCaesar
} from "./caesar.js";

import {
  encrypt as encryptVigenere,
  decrypt as decryptVigenere
} from "./vigenere.js";

const caesarTests = [
  {
    name: "Encrypt uppercase text with key 3",
    input: "HELLO",
    key: 3,
    expected: "KHOOR",
    actual: encryptCaesar("HELLO", 3)
  },
  {
    name: "Decrypt ciphertext with key 3",
    input: "KHOOR",
    key: 3,
    expected: "HELLO",
    actual: decryptCaesar("KHOOR", 3)
  },
  {
    name: "Preserve lowercase, spaces, digits, and punctuation",
    input: "Hello, World! 2026",
    key: 5,
    expected: "Mjqqt, Btwqi! 2026",
    actual: encryptCaesar("Hello, World! 2026", 5)
  },
  {
    name: "Shift key 0 keeps text unchanged",
    input: "Security Lab",
    key: 0,
    expected: "Security Lab",
    actual: encryptCaesar("Security Lab", 0)
  },
  {
    name: "Round-trip encrypt and decrypt with non-English chars",
    input: "Test نص 123",
    key: 13,
    expected: "Test نص 123",
    actual: decryptCaesar(encryptCaesar("Test نص 123", 13), 13)
  }
];

const vigenereTests = [
  {
    name: "Encrypt HELLO with key KEY",
    input: "HELLO",
    key: "KEY",
    expected: "RIJVS",
    actual: encryptVigenere("HELLO", "KEY")
  },
  {
    name: "Decrypt RIJVS with key KEY",
    input: "RIJVS",
    key: "KEY",
    expected: "HELLO",
    actual: decryptVigenere("RIJVS", "KEY")
  },
  {
    name: "Keyword skips spaces and punctuation",
    input: "Attack at Dawn!",
    key: "LEMON",
    expected: "Lxfopv ef Rnhr!",
    actual: encryptVigenere("Attack at Dawn!", "LEMON")
  },
  {
    name: "Preserve mixed case and digits",
    input: "Sec-01: Test",
    key: "key",
    expected: "Cma-01: Dcdx",
    actual: encryptVigenere("Sec-01: Test", "key")
  },
  {
    name: "Round-trip encrypt and decrypt preserves original",
    input: "Hello, مرحبا 2026!",
    key: "CIPHER",
    expected: "Hello, مرحبا 2026!",
    actual: decryptVigenere(encryptVigenere("Hello, مرحبا 2026!", "CIPHER"), "CIPHER")
  }
];

function renderTestTable(tbody, list) {
  if (!tbody) return;
  tbody.innerHTML = "";

  let passedCount = 0;

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const isPass = item.actual === item.expected;

    if (isPass) {
      passedCount++;
    }

    const badgeClass = isPass ? "badge-pass" : "badge-fail";
    const statusLabel = isPass ? "PASS" : "FAIL";

    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + item.name + "</td>" +
      "<td>" + item.input + "</td>" +
      "<td>" + item.key + "</td>" +
      "<td>" + item.expected + "</td>" +
      "<td>" + item.actual + "</td>" +
      '<td><span class="' + badgeClass + '">' + statusLabel + "</span></td>";

    tbody.appendChild(tr);
  }

  return passedCount;
}

function runAllTests() {
  const caesarBody = document.getElementById("caesar-test-results");
  const vigenereBody = document.getElementById("vigenere-test-results");
  const summaryEl = document.getElementById("test-summary");

  const caesarPassed = renderTestTable(caesarBody, caesarTests) || 0;
  const vigenerePassed = renderTestTable(vigenereBody, vigenereTests) || 0;
  const totalPassed = caesarPassed + vigenerePassed;
  const totalCount = caesarTests.length + vigenereTests.length;

  if (summaryEl) {
    summaryEl.textContent =
      "Passed " +
      totalPassed +
      " of " +
      totalCount +
      " test cases (Caesar: " +
      caesarPassed +
      "/5, Vigenère: " +
      vigenerePassed +
      "/5)";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  runAllTests();

  const runBtn = document.getElementById("run-tests-btn");
  if (runBtn) {
    runBtn.addEventListener("click", runAllTests);
  }
});