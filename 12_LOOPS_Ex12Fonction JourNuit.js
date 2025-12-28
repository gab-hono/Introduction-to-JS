/* Écris une fonction afficherCycle qui prend un paramètre n.
Cette fonction doit utiliser une boucle for pour afficher n fois :
"🌞 Jour" quand l'argument n est pair
"🌙 Nuit" quand l'argument n est impair */

function afficherCycle (n) {
    for (cycle = 0; cycle < n; cycle++) {
        if (n%2 === 0) {
            console.log("😎 Jour");
        }
        else {
            console.log("🌙Nuit");
        }
    }
}

afficherCycle(9);