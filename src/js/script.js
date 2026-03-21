/*Commencé le 07 Janvier2026*/


console.log = ("Hello everybody");
// alert est une fonction 
        alert ('Hello guys') ;
        alert ('Lorsque tu coderas et chercheras des exemples fait un tour sur le site JsFiddle');

// Maintenant place aux variables
// les variables sont des elements qui permettent de stocker une valeur 
// declaration d'une variable 
var age;
age = 2;
 // le dessus ou mettre 
 var age = 2;
 // le js utilise aussi les variables de types numbers, text et boolean

 //typeof est pour verifier le type d'une variable 
 var text = 'Merveille';
 alert(typeof text);

 // quelques opérations simples
var age = 23 + 54;
alert (age);

// la concaténation
var nom= 'MADJRI ' , prenom = 'Merveille' , presentation;
presentation = nom + prenom;
alert(presentation);

//interaction avec l'utilisateur

var userName= prompt ('Entrez votre nom ici:');
alert(userName);

var text = prompt ('Tapez quelque chose:');

var start = 'Bonjour ', name, end = ' !', result;
name = prompt('Quel est votre prénom ?');
result = start + name + end;
alert(result);

var text = 'Voici un nombre : ', number = 42, result;
result = text + number;
alert(result);

// conversion d'une chaine de caractère  
var first, second, result;
first = prompt('Entrez le premier chiffre:');
second = prompt('Entrez le second nombre:');
result = first + second;
alert(result);
var text = '23456', number;
number = parseInt(text);
alert (typeof number);
alert(number);

var first, second, result;
first = prompt('Entrez le premier chiffre :');
second = prompt('Entrez le second chiffre :');
result = parseInt(first) + parseInt(second);
alert(result);



