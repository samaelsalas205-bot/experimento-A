// JS mal escrito, no modular, con errores y mala práctica

console.log("Iniciando versión A");

// Intenta obtener elementos antes de que el DOM cargue
var b = document.getElementById("btn1");

b.onclick = function() {
    alert("Botón presionado (Versión A)");
};

// Función innecesaria sin propósito
function x(){
    for(i=0;i<10;i++){
        console.log(i);
    }
}
x();

// Variables globales, nombres confusos
var a = 10;
var y = "texto";

// Código sucio sin comentarios ni estructura
if(a > 5){
console.log("a es mayor que 5");
}else{
console.log("a no es mayor que 5");
}
