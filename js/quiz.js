var bonnes = ["a", "b", "b", "c", "b", "a", "c", "b", "c", "a"];

var textes = [
  "Coyote time",
  "Jump buffering",
  "Plus petite que l'image",
  "Saut à hauteur variable",
  "La zone invisible qui détecte les collisions",
  "Tunneling",
  "Garder la même vitesse quel que soit le nombre d'images par seconde",
  "Rubber banding",
  "Par morceaux appelés chunks, autour du joueur",
  "Affichés avec moins de détails (LOD)"
];

function corriger() {
  var formulaire = document.getElementById("formQuiz");
  var note = 0;

  for (var i = 0; i < bonnes.length; i++) {
    var choix = formulaire["q" + (i + 1)];

    for (var j = 0; j < choix.length; j++) {
      if (choix[j].checked && choix[j].value == bonnes[i]) {
        note++;
      }
    }
  }

  document.getElementById("note").innerHTML = "Votre note : " + note + " / 10";

  var liste = "";
  for (var k = 0; k < textes.length; k++) {
    liste = liste + "<li>" + textes[k] + "</li>";
  }
  document.getElementById("corrections").innerHTML = liste;
}

function effacer() {
  document.getElementById("note").innerHTML = "";
  document.getElementById("corrections").innerHTML = "";
}