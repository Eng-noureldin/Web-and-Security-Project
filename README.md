# Classical Cipher

A simple educational web project for a **Web and Security** course that explains and implements two classical ciphers—**Caesar Cipher** and **Vigenère Cipher**—using HTML, CSS, and JavaScript.

## What the Project Does

- Lets users encrypt and decrypt text using the **Caesar** and **Vigenère** ciphers.
- Shows character-by-character transformation steps to make each shift and calculation easy to follow.
- Preserves uppercase and lowercase letters while leaving spaces, numbers, symbols, and non-English characters unchanged.
- Includes pages for formulas and worked examples, automated browser tests, and project/team information.

## How the Algorithms Work

Each English letter from `A` to `Z` maps to a number from `0` to `25` (`A = 0`, `B = 1`, ..., `Z = 25`), and results wrap around the 26-letter alphabet using modulo 26 (`mod 26`).

### 1. Caesar Cipher
A fixed-shift cipher where every English letter moves forward or backward by the same integer key `k` (from `0` to `25`):
- **Encryption:** Add key `k` to letter index `x`, then take `mod 26`.
- **Decryption:** Subtract key `k` from letter index `x`, then take `mod 26`.

### 2. Vigenère Cipher
A cipher that uses an alphabetic **keyword** so different letters in the text can be shifted by different amounts:
- **Encryption:** Add the plaintext letter index and the current keyword letter index, then take `mod 26`.
- **Decryption:** Subtract the current keyword letter index from the ciphertext letter index, then take `mod 26`.
- The keyword repeats across **English letters only** and does not advance on spaces, digits, or punctuation.