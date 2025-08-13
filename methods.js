function capitalize(str){
    if(typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str){
    if(typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    return str.split('').reverse().join('');
}

const calculator = {
    add : (a, b) => a + b,
    subtract : (a, b) => a - b,
    multiply : (a, b) => a * b,
    divide : (a, b) => b === 0 ? Infinity : a / b
}

function caesarCipher(str, shift){
    if(typeof str !== 'string' || typeof shift !== 'number') {
        throw new Error('Invalid input');
    }

    return str.split('').map(char => {
        if(char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = char === char.toUpperCase() ? 65 : 97;
            return String.fromCharCode(((code - base + shift) % 26) + base);
        }
        return char;
    }).join('');
}

function analyzeArray(arr) {
    if(!Array.isArray(arr) || arr.length === 0) {
        throw new Error('Input must be a non-empty array');
    }
    
    const sum = arr.reduce((acc, val) => acc + val, 0);
    const average = sum / arr.length;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    
    return {
        average: average,
        min: min,
        max: max,
        length: arr.length
    };
}

module.exports = { capitalize, reverseString, calculator, caesarCipher, analyzeArray };