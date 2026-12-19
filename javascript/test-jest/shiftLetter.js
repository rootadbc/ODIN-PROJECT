function shiftLetter(ch, shift) {
    const isUpper = ch === ch.toUpperCase(); // Check if the letter is uppercase
    const base = isUpper ? 65 : 97; // ASCII code for 'A' is 65 and for 'a' is 97
    const position = ch.charCodeAt(0) - base; // Get the position of the letter in the alphabet (0-25)
    const newPosition = (position + shift ) % 26; // Calculate the new position after shifting, wrapping around using modulo 26
    return String.fromCharCode(newPosition + base); // Convert the new position back to a character
}

function caesarCipher(text, shift) {
    let result = ''; // Initialize an empty string to store the result
    for (const ch of text) { // Iterate through each character in the input text
        const isLetter = /[a-z]/i.test(ch); // Check if the character is a letter (case-insensitive)
        result += isLetter ? shiftLetter(ch, shift) : ch; // If it's a letter, shift it; otherwise, keep it unchanged
    }
    return result; // Return the final encrypted string
}

export default caesarCipher; // Export the caesarCipher function as the default export of the module