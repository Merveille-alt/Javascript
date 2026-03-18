// 08 Janvier 2026
// Structure conditionnelle

var result = true || true;
alert(result); // Affiche : « true »
result = true || false;
alert(result); // Affiche : « true »
result = false || false;
alert(result); // Affiche : « false »


//09 - Janvier 2026
var age = prompt ('Quel age as-tu ?');

if (age < 18) {
    alert ('Tu es mineur.');
} else {
    alert ('Tu es majeur.');
}
var number = prompt ('Entre un nombre :');

if (number % 2 === 0) { 
    alert ('Le nombre ' + number + ' est pair.');
} else {
    alert ('Le nombre ' + number + ' est impair.');
}
 