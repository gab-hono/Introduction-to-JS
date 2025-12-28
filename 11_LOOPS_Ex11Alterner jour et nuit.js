/* Écris une boucle for qui s’exécute 6 fois.
À chaque tour de boucle :
si le numéro est pair → affiche "🌞 Jour"
si le numéro est impair → affiche "🌙 Nuit" */

for (i = 1; i < 6; i++) {
    if (i%2 === 0) {
        console.log("☀ Jour");
    }
    else {
        console.log("🌙 Nuit");
    }
}