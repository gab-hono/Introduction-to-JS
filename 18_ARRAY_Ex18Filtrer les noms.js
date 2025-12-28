/* On reprend le tableau femmesInspirantes de l’exercice précédent.
Écris une boucle for qui parcourt ce tableau.
À chaque tour, affiche uniquement les noms qui contiennent plus de 12 lettres. */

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

for (let i = 0; i<femmesInspirantes.length; i++) {
  if (femmesInspirantes[i].length > 12) {
    console.log(femmesInspirantes[i]);
  }
}

//let result = femmesInspirantes.filter((letter) => letter.length > 12);
//console.log(result);
