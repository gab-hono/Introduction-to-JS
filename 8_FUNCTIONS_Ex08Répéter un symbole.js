/* Écris une fonction repeterEmoji avec deux paramètres : emoji (texte) et fois (nombre).
La fonction affiche l’emoji répété fois fois sur une ligne.
Teste avec plusieurs appels (ex. "⭐" x 5, "🎵" x 8, "🌿" x 3). */

function repeterEmoji (emoji, fois) {
    console.log(emoji.repeat(fois));
}

repeterEmoji ("🍟", 10);
repeterEmoji ("🥐", 6);
repeterEmoji ("🎨", 4);

let number = 5;

while (number < 7) {
  console.log("Le nombre est : " + number);
  number++;
}