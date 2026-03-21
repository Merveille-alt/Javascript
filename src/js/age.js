var age = parseInt(prompt('Veuillez entrer votre age'));
if (age <= 0) {
    alert('Ici on est sérieux , veuillez entrer votre véritable age !');
}
else if (age >= 0 && age <= 17){
    alert('Vous n\'êtes pas encoremajeur');
}
else if (age >= 18 && age <= 49){
    alert('Vous etes majeur mais pas senior');
}
else if (age >= 50 && age <= 59){
    alert ('Vous etes senior mais pas encore retraité');
}
else if (age>= 60 && age <= 120){
    alert('Vous etes retraité, profitez de votre temps libre !');
}
else {
    alert('Votre age n\'est pas valide');
}


