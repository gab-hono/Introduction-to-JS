/* On te donne le tableau femmesInspirantes ci-dessous.
Écris une boucle for qui parcourt ce tableau.
À chaque tour de boucle, affiche dans la console le nom correspondant, précédé de son numéro. */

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


for (let i=1; i<femmesInspirantes.length; i++) {
    console.log(i + " " + femmesInspirantes[i]);
}