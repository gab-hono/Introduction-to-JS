/* Déclare une variable meteo qui peut valoir "soleil", "pluie" ou "nuages".
Écris une condition avec if / else if / else :
Si meteo vaut "soleil", affiche "Arrose tes plantes le matin, il fera chaud 🌞💧".
Si meteo vaut "pluie", affiche "Pas besoin d’arroser aujourd’hui, la nature s’en occupe 🌧️🌿".
Si meteo vaut "nuages", affiche "Vérifie la terre de tes plantes, et arrose un peu si elle est sèche ☁️🌱".
Sinon (pour toute autre valeur), affiche "Je ne connais pas cette météo 🤔". */

let meteo = "pluie";
if (meteo == "soleil") {
    console.log("Arrose tes plantes le matin, il fera chaud 🌞💧")
}
else if (meteo == "pluie") {
    console.log("Pas besoin d'arroser aujourd'hui, la nature s'en occupe 🌧🌿")
}
else if (meteo == "nuages") {
    console.log("Vérifie la terre de tes plantes, et arrose un peu si elle est sèche ☁🌱")
} else {
    console.log("Je ne connais pas cette météo 🤔")
}
