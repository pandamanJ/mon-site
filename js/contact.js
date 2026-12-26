function envoyer() {
  var nom = document.getElementById("nom").value;
  var message = document.getElementById("message").value;

  window.location.href = "mailto:your.email@gmail.com"
    + "?subject=" + encodeURIComponent("Message de " + nom)
    + "&body=" + encodeURIComponent(message);

  return false;
}