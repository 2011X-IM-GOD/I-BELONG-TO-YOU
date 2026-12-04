// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
 { text: "HOLA PRECIOSA", time: 4 },
  { text: "COMO ESTAS HOY ?", time: 6 },
  { text: "ESPERO QUE BIEN ", time: 9 },
  { text: "NO TE HAS OLVIDADO", time: 12 },
  { text: "DE", time: 12.5 },
  { text: "MI", time: 13.5 },
  { text: "VERDAD", time: 15.7 },
  { text: "SABES ALGO", time: 16.5 },
  { text: "NO PUEDO EVITAR", time: 18.5 },
  { text: "PENSAR EN TI", time: 20 },
  { text: "Y", time: 22 },
  { text: "QUIERO DECIRTE ALGO", time: 24 },
  { text: "TE QUIERO", time: 26 },
  { text: "COMER", time: 28 },
  { text: "A BESOS", time: 30 },
  { text: "UNA VEZ YO ESTE", time: 32},
  { text: "DEVUELTA", time: 34 },
  { text: "TE MOSTRARE", time: 36 },
  { text: "EL DESEO QUE TENGO", time: 38 },
  { text: "POR TI❤️", time: 40 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.0; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);