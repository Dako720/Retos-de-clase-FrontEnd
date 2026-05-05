function generarColorAleatorio() {
  let color = "#";
  for (let i = 0; i < 6; i++) {
    let digitoAleatorio = Math.floor(Math.random() * 16);
    let digitoHexadecimal = digitoAleatorio.toString(16);
    color += digitoHexadecimal;
  }
  return color;
}

function cambiarColor() {
  let nuevoColor = generarColorAleatorio();
  let elementoFondo = document.getElementById("fondo");
  elementoFondo.style.backgroundColor = nuevoColor;
  let elementoCodigo = document.getElementById("codigo");
  elementoCodigo.textContent = nuevoColor;
  document.body.style.backgroundColor = nuevoColor;
}

document.addEventListener("DOMContentLoaded", function() {
  let boton = document.getElementById("btnCambiar");
  boton.addEventListener("click", cambiarColor);
  

  cambiarColor();
});
