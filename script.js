// --- Seleção de Elementos do DOM ---
const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');
const notificationEl = document.querySelector('.notification');

// --- Objeto com Funções de Geração ---
const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// --- Event Listeners ---
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value; // Converte para número
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password) { return; }

    navigator.clipboard.writeText(password).then(() => {
        showNotification();
    });
});

// --- Lógica de Geração de Senha ---
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    const typesCount = lower + upper + number + symbol;

    // Filtra os tipos desmarcados
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0]);

    if (typesCount === 0) {
        return '';
    }

    // Cria a senha
    for (let i = 0; i < length; i++) {
        const funcName = Object.keys(typesArr[Math.floor(Math.random() * typesArr.length)])[0];
        generatedPassword += randomFunc[funcName]();
    }

    return generatedPassword;
}

// --- Funções Geradoras de Caracteres ---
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

// --- Lógica da Notificação ---
function showNotification() {
    notificationEl.classList.add('visible');
    setTimeout(() => {
        notificationEl.classList.remove('visible');
    }, 2000); // A notificação some após 2 segundos
}