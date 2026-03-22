// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "No es secreto, tú me tiene' loco", time: -1 },
  { text: "Me siento en LSD cuando te toco", time: 4.5 },
  { text: "Soy un tonto y mil vece' me equivoco", time: 10 },
  { text: "Te quiero siempre a mi ladito como Yoko", time: 16.5 },
  { text: "Oh, no te vaya' nunca", time: 22 },
  { text: "Oh, no te vaya' nunca", time: 29 },
  { text: "Oh, no te vaya' nunca", time: 34 },
  { text: "Oh, no te vaya' nunca", time: 37 },
  { text: "Oh, no te vaya' nunca", time: 42 },
  { text: "Ey, ah", time: 45 },
  { text: "Prefiero tus labio' a cualquier premio", time: 48 },
  { text: "Prefiero tu boca que un número uno", time: 50 },
  { text: "¿Cómo llegué a ser tu rey? Eso e' un misterio", time: 53 },
  { text: "Un atardecer contigo no lo cambio por ninguno", time: 56 },
  { text: "Si tú me quisiste cuando ni yo me quería", time: 59 },
  { text: "Que tú me quisiste cuando ni yo me quería, eh", time: 66 },
  { text: "Yo tan T'Chala, tú tan princesa Diana", time: 71 },
  { text: "En la cama Lana Rhoades, en la calle siempre es pana", time: 73.5 },
  { text: "Soñé que estaba contigo en la portada", time: 77 },
  { text: "De Vogue, los dos vestido' 'e Prada", time: 78.5 },
  { text: "Que nos grabábamo' en el sofá Eames de la sala", time: 81.5 },
  { text: "Y lo enseñaba en Sunset y Cannes to' el mundo lo amaba", time: 86 },
  { text: "Este es el amor del cual mi abuelito me hablaba", time: 88.3 },
  { text: "Querer estar a tu la'o hasta que el pelo esté lleno de cana'", time: 91 },
  { text: "Yo quiero, quiero, quiero, quiero verte brillar por siempre", time: 98 },
  { text: "Yo quiero, quiero, quiero, quiero verte bailar por siempre, yeah", time: 105 },
  { text: "Tú y yo por siempre", time: 109 },
  { text: "Baby, tú y yo por siempre", time: 114 },
  { text: "No es secreto, tú me tiene' loco", time: 117 },
  { text: "Me siento en LSD cuando te toco", time: 124 },
  { text: "Soy un tonto y mil vece' me equivoco", time: 128.5 },
  { text: "Te quiero siempre a mi ladito como Yoko", time: 134.5 },
  { text: "Oh, no te vaya' nunca", time: 141 },
  { text: "Oh, no te vaya' nunca", time: 146 },
  { text: "Oh, no te vaya' nunca", time: 151 },
  { text: "Oh, no te vaya' nunca", time: 158 },
  { text: "Oh, no te vaya' nunca", time: 164 },
  { text: "Oh, no te vaya' nunca", time: 170 },
  { text: "Oh, no te vaya' nunca", time: 176 },
  { text: "Oh, no te vaya' nunca", time: 182 },
  { text: "Oh, no te vaya' nunca", time: 188 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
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