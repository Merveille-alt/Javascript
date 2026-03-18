function call () {
    alert('It is my first function');
}
call ();

function byTree() {
    var result = parseInt(prompt('Donnez le nombre à multiplier par 3'));
    alert ( result * 3);
}
byTree();
alert('A quoi sers-tu?'); 

var message = 'Ici la variable globale !';

function showMsg() {
    var message = 'Ici la variable locale !';
    alert(message);
}
showMsg();
alert(message);