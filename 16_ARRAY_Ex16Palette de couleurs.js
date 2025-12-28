/*Crée un tableau couleurs avec 3 couleurs de ton choix (par ex. ["🔴", "🟢", "🔵"]).
Ajoute une couleur à la fin du tableau avec push().
Supprime la dernière couleur avec pop().
Ajoute une couleur au début du tableau avec unshift().
Supprime la première couleur avec shift().
Affiche l’indice de la couleur 🟢 avec indexOf().
Vérifie si le tableau contient la couleur 🟣 avec includes().*/

let couleurs = ["🔴", "🟡", "🔵", "🟣"];
couleurs.push("🟢");
console.log(couleurs);
couleurs.pop()
console.log(couleurs);
couleurs.unshift("⚫");
console.log(couleurs);
couleurs.shift()
console.log(couleurs);
console.log(couleurs.indexOf("🟢"));
console.log(couleurs.includes("🟣"));