
function encrypt(text, key) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char >= 'A' && char <= 'Z') {
            let code = char.charCodeAt(0) - 65;
            result += String.fromCharCode((code + key) % 26 + 65);
        } 
        else {
            result += char;
        }
    }

    return result;
}

function decrypt(text, key) {
    return encrypt(text, (26 - key) % 26);
}

// Example
let message = "HELLO WORLD";
let key = 3;

let encrypted = encrypt(message, key);
let decrypted = decrypt(encrypted, key);

console.log("Original:", message);
console.log("Encrypted:", encrypted);
console.log("Decrypted:", decrypted);
