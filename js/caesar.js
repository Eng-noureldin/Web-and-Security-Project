/**
 * Validates the input text and Caesar shift key.
 * @param {string} text - Input text.
 * @param {number} key - Integer shift key between 0 and 25.
 * @returns {{ valid: boolean, error?: string }}
 */
export function validate(text, key) {
  if (typeof text !== "string") {
    return {
      valid: false,
      error: "Input text must be a string."
    };
  }

  if (!Number.isInteger(key) || key < 0 || key > 25) {
    return {
      valid: false,
      error: "Invalid key. Enter an integer between 0 and 25."
    };
  }

  return { valid: true };
}

function normalizeModulo(value) {
  return ((value % 26) + 26) % 26;
}

/**
 * Encrypts plaintext using the Caesar Cipher.
 * @param {string} text
 * @param {number} key
 * @returns {string}
 */
export function encrypt(text, key) {
  const validation = validate(text, key);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  let result = "";

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char >= "A" && char <= "Z") {
      const code = char.charCodeAt(0) - 65;
      result += String.fromCharCode(normalizeModulo(code + key) + 65);
    } else if (char >= "a" && char <= "z") {
      const code = char.charCodeAt(0) - 97;
      result += String.fromCharCode(normalizeModulo(code + key) + 97);
    } else {
      result += char;
    }
  }

  return result;
}

/**
 * Decrypts ciphertext using the Caesar Cipher.
 * @param {string} text
 * @param {number} key
 * @returns {string}
 */
export function decrypt(text, key) {
  const validation = validate(text, key);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  return encrypt(text, normalizeModulo(26 - key));
}

/**
 * Generates step-by-step transformation data for English letters only.
 * @param {string} text
 * @param {number} key
 * @param {"encrypt" | "decrypt"} mode
 * @returns {Array<{
 *   step: number,
 *   char: string,
 *   inputIndex: number,
 *   keyChar: null,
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
  let stepNumber = 1;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    let base;

    if (char >= "A" && char <= "Z") {
      base = 65;
    } else if (char >= "a" && char <= "z") {
      base = 97;
    } else {
      continue;
    }

    const inputIndex = char.charCodeAt(0) - base;
    const resultIndex =
      mode === "encrypt"
        ? normalizeModulo(inputIndex + key)
        : normalizeModulo(inputIndex - key);

    result.push({
      step: stepNumber++,
      char,
      inputIndex,
      keyChar: null,
      shift: key,
      resultIndex,
      outputChar: String.fromCharCode(resultIndex + base)
    });
  }

  return result;
}