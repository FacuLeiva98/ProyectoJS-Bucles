//Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir,
 //si la edad ingresada no es un número válido indicarlo en un mensaje.

 let edad = parseInt(prompt('ingrese su edad'))

 if (edad >= 18 && edad <= 71){
    document.writeln(`puedes conducir con `+ edad + ` años`)
 } else  {
    document.writeln(`no puedes conducir`)
 }