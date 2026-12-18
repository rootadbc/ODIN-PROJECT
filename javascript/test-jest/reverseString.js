// Function to reverse a string

function reverseString(str) {
    // Split the string into an array of characters, reverse the array, and join it back into a string

    const letters = str.split('');
    const flipped = letters.reverse();
    return flipped.join('');

}

// Export the function for use in other files
export default reverseString;