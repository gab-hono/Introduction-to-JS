/* On reprend le tableau femmesInspirantes des exercices précédents.
Écris une boucle for qui parcourt ce tableau.
Affiche chaque nom transformé en majuscules.
Bonus : n’affiche que le prénom (le premier mot du nom complet). */

let femmesInspirantes = [
  "Barbara Chase",
  "Beatrice Worsley",
  "Bella Guerin",
  "Chimamanda Ngozi Adichie",
  "Clara Zetkin",
  "Claudie Haigneré",
  "Doria Shafik",
  "Doris Stauffer",
  "Dorothy Vaughan",
  "Elizabeth Feinler",
  "Ella Shohat",
  "Emma Watson",
  "Fatoumata Kébé",
  "Frances Spence",
  "Frida Kahlo"
];

for (let i=0; i<femmesInspirantes.length; i++) {
    console.log(femmesInspirantes[i].toUpperCase());
}

for (let i=0; i<femmesInspirantes.length; i++) {
    let prenom = femmesInspirantes[i].split(" ")[0];
    console.log(prenom);
}