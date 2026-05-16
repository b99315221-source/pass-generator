const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');
const generateBtn = document.getElementById('generate-btn');
const toast = document.getElementById('toast');
const strengthMeter = document.querySelector('.generator-card');

const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// Update length display
lengthSlider.addEventListener('input', () => {
    lengthValue.innerText = lengthSlider.value;
    generatePassword();
});

// Generate button click
generateBtn.addEventListener('click', () => {
    generatePassword();
});

// Copy to clipboard
copyBtn.addEventListener('click', () => {
    const password = passwordDisplay.value;
    if (!password) return;
    
    navigator.clipboard.writeText(password).then(() => {
        showToast();
    });
});

function generatePassword() {
    const length = +lengthSlider.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    let generatedPassword = '';
    const typesCount = hasLower + hasUpper + hasNumber + hasSymbol;
    const typesArr = [{ lower: hasLower }, { upper: hasUpper }, { number: hasNumber }, { symbol: hasSymbol }]
        .filter(item => Object.values(item)[0]);

    if (typesCount === 0) {
        passwordDisplay.value = '';
        updateStrength(0);
        return;
    }

    for (let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }

    const finalPassword = generatedPassword.slice(0, length).split('').sort(() => Math.random() - 0.5).join('');
    passwordDisplay.value = finalPassword;
    
    calculateStrength(finalPassword);
}

function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.';
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function calculateStrength(password) {
    let score = 0;
    if (password.length > 8) score++;
    if (password.length > 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    updateStrength(score);
}

function updateStrength(score) {
    const strengthText = document.getElementById('strength-text');
    strengthMeter.classList.remove('strength-weak', 'strength-medium', 'strength-strong');

    if (score < 2) {
        strengthText.innerText = 'Weak';
        strengthMeter.classList.add('strength-weak');
    } else if (score < 4) {
        strengthText.innerText = 'Medium';
        strengthMeter.classList.add('strength-medium');
    } else {
        strengthText.innerText = 'Strong';
        strengthMeter.classList.add('strength-strong');
    }
}

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Initial generation
generatePassword();
