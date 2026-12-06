
function encrypt(text, key) {
    validateText(text);
    validateKey(key);

    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let code;
        let base;

        if (char >= 'A' && char <= 'Z') {
            code = char.charCodeAt(0) - 65;
            base = 65;
        } else if (char >= 'a' && char <= 'z') {
            code = char.charCodeAt(0) - 97;
            base = 97;
        } else {
            result += char;
            continue;
        }

        result += String.fromCharCode(((code + key) % 26 + 26) % 26 + base);
    }

    return result;
}

function decrypt(text, key) {
    validateText(text);
    validateKey(key);
    return encrypt(text, (26 - key) % 26);
}

function validateText(text) {
    if (typeof text !== "string") {
        throw new TypeError("Text must be a string.");
    }
}

function validateKey(key) {
    if (!Number.isInteger(key)) {
        throw new TypeError("Key must be an integer.");
    }

    if (key < 0 || key > 25) {
        throw new RangeError("Key must be between 0 and 25.");
    }
}

function getLetterInfo(text, key, decryptMode = false) {
    const steps = [];
    let number = 1;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        let base;
        let index;

        if (char >= "A" && char <= "Z") {
            base = 65;
            index = char.charCodeAt(0) - base;
        } else if (char >= "a" && char <= "z") {
            base = 97;
            index = char.charCodeAt(0) - base;
        } else {
            continue;
        }

        const shift = decryptMode ? ((26 - key) % 26) : key;
        const result = (index + shift) % 26;

        steps.push({
            number: number++,
            char,
            index,
            key,
            result,
            output: String.fromCharCode(result + base)
        });
    }

    return steps;
}

function initializeCaesarUI() {
    const textInput = document.getElementById("caesar-text");
    const keyInput = document.getElementById("caesar-key");
    const counter = document.getElementById("caesar-counter");
    const errorBox = document.getElementById("caesar-error");
    const output = document.getElementById("caesar-output");
    const stepsBody = document.getElementById("caesar-steps");

    if (!textInput || !keyInput) {
        return;
    }

    function showError(error) {
        errorBox.textContent = error.message;
        errorBox.hidden = false;
    }

    function clearError() {
        errorBox.textContent = "";
        errorBox.hidden = true;
    }

    function updateCounter() {
        const length = textInput.value.length;
        counter.textContent = `Characters: ${length}`;
    }

    function renderSteps(text, key, decryptMode) {
        stepsBody.innerHTML = "";

        getLetterInfo(text, key, decryptMode).forEach((step) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${step.number}</td>
                <td>${step.char}</td>
                <td>${step.index}</td>
                <td>${decryptMode ? (26 - step.key) % 26 : step.key}</td>
                <td>${step.result}</td>
                <td>${step.output}</td>
            `;
            stepsBody.appendChild(row);
        });
    }

    function transform(decryptMode) {
        clearError();

        try {
            const text = textInput.value;
            const keyValue = keyInput.value.trim();

            if (keyValue === "") {
                throw new RangeError("Key must be between 0 and 25.");
            }

            const key = Number(keyValue);

            const transformed = decryptMode ? decrypt(text, key) : encrypt(text, key);
            output.textContent = transformed;
            renderSteps(text, key, decryptMode);
        } catch (error) {
            showError(error);
        }
    }

    textInput.addEventListener("input", updateCounter);
    document.getElementById("caesar-encrypt").addEventListener("click", () => transform(false));
    document.getElementById("caesar-decrypt").addEventListener("click", () => transform(true));
    document.getElementById("caesar-clear").addEventListener("click", () => {
        textInput.value = "";
        keyInput.value = "3";
        output.textContent = "";
        stepsBody.innerHTML = "";
        clearError();
        updateCounter();
        textInput.focus();
    });

    updateCounter();
}

if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeCaesarUI);
    } else {
        initializeCaesarUI();
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { encrypt, decrypt, validateText, validateKey, getLetterInfo };
}

