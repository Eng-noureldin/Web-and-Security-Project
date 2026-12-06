
/**
 * Validates the input text and Vigenere key.
 * @param {string} text - Input text.
 * @param {string} key - Alphabetic encryption key.
 * @returns {{ valid: boolean, error?: string }}
 */
export function validate(text, key) {
  if (typeof text !== "string") {
    return {
      valid: false,
      error: "Input text must be a string."
    };
  }

  if (typeof key !== "string" || !/^[a-zA-Z]+$/.test(key)) {
    return {
      valid: false,
      error: "Invalid key. Use English letters only."
    };
  }

  return { valid: true };
}

/**
 * Normalizes a value to the range 0-25.
 * @param {number} value
 * @returns {number}
 */
function normalizeModulo(value) {
  return ((value % 26) + 26) % 26;
}

/**
 * Encrypts plaintext using the Vigenere Cipher.
 * @param {string} text
 * @param {string} key
 * @returns {string}
 */
export function encrypt(text, key) {
  const validation = validate(text, key);

  if (!validation.valid) {
    throw new Error(validation.error);
  }

  let result = "";
  let keyIndex = 0;

  const normalizedKey = key.toUpperCase();

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[a-zA-Z]/.test(char)) {
      const shift =
        normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - 65;

      const base = char === char.toUpperCase() ? 65 : 97;
      const inputIndex = char.charCodeAt(0) - base;

      const resultIndex = normalizeModulo(inputIndex + shift);

      result += String.fromCharCode(resultIndex + base);

      keyIndex++;
    } else {
      result += char;
    }
  }

  return result;
}

/**
 * Decrypts ciphertext using the Vigenere Cipher.
 * @param {string} text
 * @param {string} key
 * @returns {string}
 */
export function decrypt(text, key) {
  const validation = validate(text, key);

  if (!validation.valid) {
    throw new Error(validation.error);
  }

  let result = "";
  let keyIndex = 0;

  const normalizedKey = key.toUpperCase();

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[a-zA-Z]/.test(char)) {
      const shift =
        normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - 65;

      const base = char === char.toUpperCase() ? 65 : 97;
      const inputIndex = char.charCodeAt(0) - base;

      const resultIndex = normalizeModulo(inputIndex - shift);

      result += String.fromCharCode(resultIndex + base);

      keyIndex++;
    } else {
      result += char;
    }
  }

  return result;
}

/**
 * Generates step-by-step transformation data
 * for English letters only.
 *
 * @param {string} text
 * @param {string} key
 * @param {"encrypt" | "decrypt"} mode
 * @returns {Array<{
 *   step: number,
 *   char: string,
 *   inputIndex: number,
 *   keyChar: string | null,
 *   shift: number,
 *   resultIndex: number,
 *   outputChar: string
 * }>}
 */
export function steps(text, key, mode) {
  const validation = validate(text, key);

  if (!validation.valid) {
    throw new Error(validation.error);
  }

  if (mode !== "encrypt" && mode !== "decrypt") {
    throw new Error("Invalid mode. Use encrypt or decrypt.");
  }

  const result = [];
  let keyIndex = 0;
  let stepNumber = 1;

  const normalizedKey = key.toUpperCase();

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[a-zA-Z]/.test(char)) {
      const keyChar =
        normalizedKey[keyIndex % normalizedKey.length];

      const shift = keyChar.charCodeAt(0) - 65;

      const base = char === char.toUpperCase() ? 65 : 97;

      const inputIndex = char.charCodeAt(0) - base;

      const resultIndex = mode === "encrypt"
        ? normalizeModulo(inputIndex + shift)
        : normalizeModulo(inputIndex - shift);

      const outputChar = String.fromCharCode(resultIndex + base);

      result.push({
        step: stepNumber,
        char: char,
        inputIndex: inputIndex,
        keyChar: keyChar,
        shift: shift,
        resultIndex: resultIndex,
        outputChar: outputChar
      });

      keyIndex++;
      stepNumber++;
    }
  }

  return result;
}
