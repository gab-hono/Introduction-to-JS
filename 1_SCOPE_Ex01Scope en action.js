/* Dans un fichier exercice_j03_ex01.js

Déclare une variable micro qui contient "🎤".
Déclare une variable musique qui contient "🎶" à l’intérieur d’un bloc { } (par exemple un if (true) { ... }).
Affiche micro et musique à l’intérieur du bloc → que se passe-t-il ?
Essaie ensuite d’afficher micro et musique en dehors du bloc → que se passe-t-il ?
Déplace la déclaration de musique en dehors du bloc, puis recommence → qu’est-ce qui change ? */

let micro = "🎤";
if (true) {
    let musique = "🎵";
    console.log(micro);
    console.log(musique);
    }
let musique = "🎶";
    console.log(micro);
    console.log(musique);
