// --- DOM Selections ---
const displayInput = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthValText = document.getElementById('length-val');

const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');

// --- Global Character Pool Libraries ---
const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// --- 1. Dynamic Slider Update ---
// Synchronizes slider thumb movement with onscreen numeric text
lengthSlider.addEventListener('input', function() {
    lengthValText.textContent = lengthSlider.value;
});

// --- 2. Password Generation Core Logic ---
function generatePassword() {
    const targetLength = parseInt(lengthSlider.value);
    let masterCharacterPool = '';
    let generatedPassword = '';

    // Conditionally concatenate chosen pools into a unified pool string
    if (uppercaseCheck.checked) masterCharacterPool += charSets.uppercase;
    if (lowercaseCheck.checked) masterCharacterPool += charSets.lowercase;
    if (numbersCheck.checked) masterCharacterPool += charSets.numbers;
    if (symbolsCheck.checked) masterCharacterPool += charSets.symbols;

    // Boundary Exception check: If no criteria boxes are ticked
    if (masterCharacterPool === '') {
        alert('Please select at least one character type option!');
        displayInput.value = '';
        return;
    }

    // Iteratively fetch a random character sample up to the defined password length
    for (let i = 0; i < targetLength; i++) {
        const randomIndex = Math.floor(Math.random() * masterCharacterPool.length);
        generatedPassword += masterCharacterPool.charAt(randomIndex);
    }

    // Assign final string value to display element
    displayInput.value = generatedPassword;
    
    // Reset Copy Button text if user is running consecutive passes
    copyBtn.textContent = 'Copy';
}

// --- 3. Clipboard Copy API Logic ---
function copyToClipboard() {
    const passwordText = displayInput.value;

    // Do nothing if string is empty
    if (!passwordText) return;

    // Use built-in browser Async Clipboard access module safely
    navigator.clipboard.writeText(passwordText).then(function() {
        // Change button status text momentarily on operational success
        copyBtn.textContent = 'Copied!';
    }).catch(function(err) {
        console.error('Failed to copy text safely: ', err);
    });
}

// --- 4. Event Binding Hooks ---
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Execute an initial generation automatically when the app boots up on screen
generatePassword();