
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

// Example
let message = "Hello World";
let key = 3;

let encrypted = encrypt(message, key);
let decrypted = decrypt(encrypted, key);

console.log("Original:", message);
console.log("Encrypted:", encrypted);
console.log("Decrypted:", decrypted);

module.exports = { encrypt, decrypt, validateKey };
