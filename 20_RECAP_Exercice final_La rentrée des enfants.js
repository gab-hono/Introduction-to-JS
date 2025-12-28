/* Déclare un tableau vetements avec différents choix possibles
Exemple : ["t-shirt", "pull", "manteau", "k-way", "bottes"]
Écris une fonction choisirVetements qui prend un paramètre meteo
Exemple : "soleil", "pluie", "froid")
À l’intérieur de la fonction :
déclare un tableau vide choixDuJour
utilise une condition if / else if / else pour remplir ce tableau selon la météo :
☀️ Soleil → t-shirt
🌧️ Pluie → k-way + bottes
❄️ Froid → pull + manteau
utilise une boucle for pour afficher la phrase : "Aujourd'hui, mon enfant doit porter : X" pour chaque vêtement de choixDuJour.
Appelle la fonction plusieurs fois avec des valeurs différentes pour tester. */

let vetements = ["👕t-shirt", "⛄chapeau", "🧥manteau", "🥾bottes", "🩳shorts"]

function choisirVetements (meteo) {
    let choixDuJour = [];
     if (meteo === "soleil") {
        choixDuJour = [vetements[0] + " + " + vetements[4] + "."];

    } else if (meteo === "pluie") {
        choixDuJour = [vetements[1] + " + " + vetements[3] + "."];

    } else if (meteo === "froid") {
        choixDuJour = [vetements[1] + " + " + vetements[2] + "."];
    }

    for (let i=0; i<choixDuJour.length; i++) {
        console.log("Aujourd'hui, mon enfant doit porter: " + choixDuJour)
    }                
}

choisirVetements("soleil");
choisirVetements("pluie");
choisirVetements("froid");