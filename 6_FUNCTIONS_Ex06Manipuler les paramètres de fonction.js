/* Écris une fonction cuire qui prend deux paramètres : plat (texte) et minutes (nombre).
La fonction affiche : "⏱️ Le plat PLAT cuira pendant MIN minutes."
Appelle la fonction avec au moins 3 plats différents (ex. "pâtes", "pizza", "crêpes"). */

function cuire (plat, minutes) {
    console.log("⏱ Le plat " + plat + " cuira pendant " + minutes + " minutes.");
}

cuire ("pâtes", 20);
cuire ("soupe", 5);
cuire ("pad thai", 20);