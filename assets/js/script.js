// JS de PINTAR

function pintar(elemento, color = "green") {
  elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");

// Solo ejecuta esta parte si existe ele1 (cuando estás en pintar.html de otra manera se me caía)
if (ele) {
  pintar(ele);  // Verde por defecto al cargar
   ele.addEventListener("click", function () {
    pintar(ele, "yellow");
  });
}


// JS DE CUATRO COLORES - DEL EJERCICIO 3

const idsColores = ["azul", "rojo", "verde", "amarillo"];

idsColores.forEach((id) => {
  const div = document.getElementById(id);
  if (div) {
    div.addEventListener("click", function () {
      div.style.backgroundColor = "black";
    });
  }
});


// JS CAMBIA COLOR SEGUN LETRAS DEL TECLADO a/s/d y crea divs con cada q/w/e

let colorGlobal = "";
const keyDiv = document.getElementById("key");

function crearDiv(color) {
  const nuevo = document.createElement("div");
  nuevo.style.width = "200px";
  nuevo.style.height = "200px";
  nuevo.style.backgroundColor = color;
  nuevo.style.border = "1px solid black";
  nuevo.style.marginTop = "10px";
  document.body.appendChild(nuevo);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "a") {
    colorGlobal = "pink";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;

  } else if (event.key === "s") {
    colorGlobal = "orange";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;

  } else if (event.key === "d") {
    colorGlobal = "skyblue";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;

  } else if (event.key === "q") {
    crearDiv("purple");

  } else if (event.key === "w") {
    crearDiv("gray");

  } else if (event.key === "e") {
    crearDiv("brown");
  }
});
