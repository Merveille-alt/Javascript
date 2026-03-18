alert('Salut, bienvenue sur le site de calcul!');

alert('Ici, tu pourras faire des opérations simples comme l\'addition, la soustraction, la multiplication et la division.');
var firstNumber, secondNumber, operation, result;
firstNumber = prompt('Entrez le premier nombre :');
secondNumber = prompt('Entrez le second nombre :');
operation = prompt('Quelle opération voulez-vous effectuer ? (entrez +, -, * ou /)');
firstNumber = parseFloat(firstNumber);
secondNumber = parseFloat(secondNumber);
if (operation === '+') {
    result = firstNumber + secondNumber;
}
else if (operation === '-'){
    result = firstNumber - secondNumber;
}
else if (operation === '*'){
    result = firstNumber * secondNumber;
}   
else if (operation === '/'){
    if (secondNumber !== 0) {
        result = firstNumber / secondNumber;
    } else {
        alert('Erreur : Division par zéro!');
    }
} else {
    alert('Opération non reconnue!');
}