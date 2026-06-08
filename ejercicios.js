//ejercicio1
let unidad, cantidad, mi, km,mt;
unidad = parseInt(prompt("digite 1 para millas - 2 para kilometros - 3 para metros"));
cantidad =prompt("digite el valor a convertir");
switch(unidad){
    case 1:
        km = cantidad * 1.6093;
        mt = cantidad * 1609.34;
        document.write(cantidad + "millas, equivalen a" + km + "kilometros, a "+ mt + "metros");
        break;
        case 2:
            mi = cantidad * 0.00062137;
            mt = cantidad * 1000; 
            document.write(cantidad + "kilometros equivalen a" + mi + "millas, a" + mt + "metros");
        break;

        case 3:
            mi = cantidad * 0.00062137
            km = cantidad * 0.001;
            document.write(cantidad + "metros, equivalen a" + mi + "millas, a" + km + "kilometros");
             break;
            default:

                document.write("valor incorrecto");
                break;

} 
//ejercicio2
let d1, d2, d3, d4, d5, d6, num, coc;
num = prompt("digite un numero de 6 cifras");
d6 = num % 10;
coc = Math.trunc(num/ 10);
d5 = num % 10;
coc = Math.trunc(num/ 10);
d4 = num % 10;
coc = Math.trunc(num/ 10);
d3 = num % 10;
coc = Math.trunc(num/ 10);
d2 = num % 10;
coc = Math.trunc(num/ 10);
d1 = num % 10;
coc = Math.trunc(coc/ 10);
document.write(d6 + "" + d5 + "" + d4 + "" + d3 + "" + d2 + "" + d1);
document.write("la suma de las cifras centrales es:" (d3+d4));
document.write("el resultado de la multiplicacion es:" (d1*d6));
document.write("la resta es:" + (d2-d5));                

//ejercicio3
let segundo,hora, minute;
segundo = parseInt(prompt("Ingrese segundos: "));
hora = parseInt(prompt("Ingrese horas: "));
minuto = parseInt(prompt("Ingrese minutos: "));

segundo++;

if (segundo === 60) {
    segundo = 0;
    minuto++;

    if (minuto === 60) {
        minuto = 0;
        hour++;

        if (hora === 24) {
            hora = 0;
        }
    }
}
alert("Nueva hora: " + hora + ":" + minuto + ":" + segundo);

//ejercicio4
let a = parseFloat(prompt("Ingrese valor de a:"));
let b = parseFloat(prompt("Ingrese valor de b:"));
let c = parseFloat(prompt("Ingrese valor de c:"));
let discriminante = (b * b) - (4 * a * c);

console.log("Discriminante:", discriminante);

if (discriminante > 0) {

    let x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
    let x2 = (-b - Math.sqrt(discriminante)) / (2 * a);

    console.log("Hay DOS soluciones reales");
    console.log("x1 =", x1);
    console.log("x2 =", x2);
}
else if (discriminante === 0) {

    let x = (-b) / (2 * a);

    console.log("Hay UNA solución real");
    console.log("x =", x);
}

else {

    console.log("Hay DOS soluciones imaginarias");

    let parteReal = (-b / (2 * a));
    let parteImaginaria =
        Math.sqrt(-discriminante) / (2 * a);

    console.log(
        "x1 =",
        parteReal + " + " + parteImaginaria + "i"
    );

    console.log(
        "x2 =",
        parteReal + " - " + parteImaginaria + "i"
    );
}

//ejercicio5
let continuarPrograma = true;

let entrada1 = prompt("Escribe el primer digito:");
let digito1 = parseInt(entrada1);

if (digito1 % 2 === 0) {
    alert("Hay una aeronave en el aire.");
} else {
    alert("No hay aeronaves en el aire. Operación cancelada.");
    continuarPrograma = false; 
}

if (continuarPrograma) {

    let entrada2 = prompt("Escribe el segundo digito:");
    let digito2 = parseInt(entrada2);

    if (digito2 === 1) {
        alert('Avion Militar');
    } else if (digito2 === 2) {
        alert('Avion civil de carga');
    } else if (digito2 === 3) {
        alert('Avion civil de pasajeros');
    } else if (digito2 === 4) {
        alert('Aeronave sin permiso');
    } else if (digito2 === 5) {
        alert('Aeronave de supertransporte');
    } else if (digito2 === 6) {
        alert('Aeronave enemiga');
    } else if (digito2 === 7) {
        alert('Avion Mixto');
    } else if (digito2 === 8) {
        alert('Helicoptero');
    } else if (digito2 === 9) {
        alert('Globo Aerostatico');
    } else if (digito2 === 0) {
        alert('Dirigible');
    } else {
        alert('Aeronave no registrada');
    }
    let entradaKilometros = prompt('Escribe el tercer digito:');
    let kilometros = parseInt(entradaKilometros);
    
    alert('La distancia es: ' + kilometros + ' kilometros ');

    let entrada4 = prompt('Escribe el cuarto digito:');
    let digito4 = parseInt(entrada4);

    if (digito4 === 0 || digito4 === 1) {
        alert("La direccion es: Norte");
    } else if (digito4 === 2 || digito4 === 3) {
        alert("La direccion es: Sur");
    } else if (digito4 === 4 || digito4 === 5) {
        alert("La direccion es: Oriente");
    } else if (digito4 === 6 || digito4 === 7) {
        alert("La direccion es: Occidente");
    } else if (digito4 === 8 || digito4 === 9) {
        alert("La direccion es: Desconocida");
    } else {
        alert("Direccion no valida");
    }
}

//ejercicio6
    let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
let numero = prompt("Ingresa un número del 1 al 7:");

if (numero >= 1 && numero <= 7) {
    let indice = numero - 1; 
    document.write("El día es: " + dias[indice]);
} else {
    document.write("Número inválido. Debe ser entre 1 y 7.");
}

//ejercicio7
let numeros = [10, 15, 42, 35, 13, 85, 22];
let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
}

document.write("La suma total es: " + suma);

ejercicio8
let misNumeros = [];
let entrada = prompt("Ingresa un número (0 o letra para terminar):");

while (entrada != 0 && !isNaN(entrada)) {
    misNumeros.push(Number(entrada));
    entrada = prompt("Ingresa otro número (0 o letra para terminar):");
}

let pares = 0;
let impares = 0;

for (let i = 0; i < misNumeros.length; i++) {
    if (misNumeros[i] % 2 === 0) {
        pares = pares + 1;
    } else {
        impares = impares + 1;
    }
}

document.write("Números ingresados: " + misNumeros + "<br>");
document.write("Cantidad de pares: " + pares + "<br>");
document.write("Cantidad de impares: " + impares + "<br>");

//ejercicio9
let ajedrez = 0;
let atletismo = 0;
let futbol = 0;
let gimnasia = 0;
let natacion = 0;

for (let i = 1; i <= 400; i++) {
    let deporte = prompt("Persona " + i + ". Ingrese deporte (1-Ajedrez, 2-Atletismo, 3-Fútbol, 4-Gimnasia, 5-Natación):");
    
    if (deporte == "1") {
        ajedrez = ajedrez + 1;
    } else if (deporte == "2") {
        atletismo = atletismo + 1;
    } else if (deporte == "3") {
        futbol = futbol + 1;
    } else if (deporte == "4") {
        gimnasia = gimnasia + 1;
    } else if (deporte == "5") {
        natacion = natacion + 1;
    } else {
        alert("Opción no válida");
        i = i - 1;
    }
}

document.write("Ajedrez: " + ajedrez + "<br>");
document.write("Atletismo: " + atletismo + "<br>");
document.write("Fútbol: " + futbol + "<br>");
document.write("Gimnasia: " + gimnasia + "<br>");
document.write("Natación: " + natacion + "<br>");

ejercicio9
let claveCorrecta = "1234";
let intentos = 0;
let acertado = false;

while (intentos < 3 && acertado == false) {
    let password = prompt("Ingrese su contraseña:");
    intentos = intentos + 1;
    
    if (password == claveCorrecta) {
        alert("Acceso concedido");
        acertado = true;
    } else {
        alert("Acceso Denegado");
    }
}

if (acertado == false) {
    alert("Alerta, intruso");
}

//ejercicio10
let contadorPares = 0;
let numero = prompt("Ingrese un número par:");

while (numero % 2 === 0) {
    contadorPares = contadorPares + 1;
    numero = prompt("Ingrese otro número par:");
}

document.write("El programa acabó porque ingresó un impar.<br>");
document.write("Cantidad de números pares ingresados: " + contadorPares);

ejercicio11-huevos

function recogerDatos(){
    let nom, tel, correo, frec, dia;
    let cantA, cantAA, cantAAA, ctotal, vtotal, dcto=0, otrod=0, vfinal, totalPago;
 
    nom = document.getElementById("cliente").value;     //Se guarda el nombre del cliente en la variable nom
    tel = document.getElementById("tel").value;         //Se guarda el telefono del cliente en la variable tel
    correo = document.getElementById("email").value;    //Se guarda el correo del cliente en la variable correo
    frec = document.getElementById("frec").checked;     //Se guarda el estado del checkbox en la variable frec, si esta marcado se guarda true, si no esta marcado se guarda false
    cantA = document.getElementById("cantA").value;     //Se guarda la cantidad de huevos tipo A en la variable cantA
    cantAA = document.getElementById("cantAA").value;   //Se guarda la cantidad de huevos tipo AA en la variable cantAA
    cantAAA = document.getElementById("cantAAA").value; //Se guarda la cantidad de huevos tipo AAA en la variable cantAAA
    dia = document.getElementById("dia").value;         //Se guarda el día de compra en la variable dia, dependiendo del valor seleccionado se guardará 1, 2 o 3
   
    ctotal = parseInt(cantA) + parseInt(cantAA) + parseInt(cantAAA);//Se calcula el total de huevos comprados sumando las cantidades de cada tipo de huevo, se utiliza parseInt para convertir las cadenas de texto a números enteros
    vtotal = (parseInt(cantA)*600) + (parseInt(cantAA)*700) + (parseInt(cantAAA)*750);//Se calcula el valor total de la compra multiplicando la cantidad de cada tipo de huevo por su precio correspondiente, se utiliza parseInt para convertir las cadenas de texto a números enteros
    if(ctotal>=30 && ctotal<=45){//Se calcula el descuento dependiendo del total de huevos comprados, si el total de huevos comprados esta entre 30 y 45 se aplica un descuento del 10% sobre el valor total de la compra
        dcto = vtotal*0.1;
    } else if(ctotal>=46 && ctotal<=70){//Si el total de huevos comprados esta entre 46 y 70 se aplica un descuento del 15% sobre el valor total de la compra
        dcto = vtotal*0.15;
    } else if(ctotal>=71 && ctotal<=100){//Si el total de huevos comprados esta entre 71 y 100 se aplica un descuento del 20% sobre el valor total de la compra
        dcto = vtotal*0.2;
    } else if(ctotal>100){//Si el total de huevos comprados es mayor a 100 se aplica un descuento del 25% sobre el valor total de la compra
        dcto = vtotal*0.25;
    } else {//Si el total de huevos comprados es menor a 30 no se aplica ningún descuento
        dcto = 0;
    }
    if (frec===true){//Si el cliente es frecuente se aplica un descuento adicional del 2.5% sobre el valor total de la compra después de aplicar el descuento por cantidad de huevos comprados
        otrod = vtotal * 0.025;
        frec = ". Sí";
    } else {
        otrod = 0;
        frec = ". No";
    }
 
    vfinal = vtotal - dcto - otrod;//Se calcula el valor total de la compra después de aplicar los descuentos restando el descuento por cantidad de huevos comprados y el descuento adicional por ser cliente frecuente al valor total de la compra antes de descuentos
 
    switch (dia){
        case "1":
            totalPago = vfinal+(vfinal*0.05);//Si el día de compra es lunes a viernes se aplica un recargo del 5% sobre el valor total de la compra después de aplicar los descuentos
            dia = "de Lunes a Viernes";
            break;
        case "2":
            totalPago = vfinal-(vfinal*0.05);//Si el día de compra es sábado se aplica un descuento del 5% sobre el valor total de la compra después de aplicar los descuentos
            dia = "Sábado";
            break;
        case "3":
            totalPago = vfinal; //Si el día de compra es domingo no se aplica ningún recargo ni descuento adicional sobre el valor total de la compra después de aplicar los descuentos
            dia = "Domingo";
            break;
    }
 
    alert(nom + ", compró " + cantA + " huevos tipo A, " + cantAA + " huevos tipo AA y " + cantAAA + " huevos tipo AAA, el día " + dia + frec + " es cliente frecuente." + "\nCompró un total de " + ctotal + " huevos por un valor de $" + vtotal + ", con un descuento de $" + dcto + " por cantidad de huevos comprados y un descuento adicional de $" + otrod + " por ser cliente frecuente, el valor total a pagar es de $" + totalPago);
 
}
//ejercicio12

let x = prompt("Ingrese el valor de X:");
let n = prompt("Ingrese el límite máximo de N (debe ser par):");

let suma = 0;

for (let i = 2; i <= n; i = i + 2) {
    suma = suma + (Math.pow(x, i) / i);
}

document.write("El resultado de la serie es: " + suma);


