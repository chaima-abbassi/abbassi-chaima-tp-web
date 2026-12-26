// 1. Gestion du menu hamburger sur mobile
let btnHamburger = document.getElementById("btn-hamburger");
let menuNav = document.getElementById("menu-nav");

btnHamburger.onclick = function () {
    if (menuNav.className == "menu-ferme") {
        menuNav.className = "menu-ouvert";
    } else {
        menuNav.className = "menu-ferme";
    }
};

// Fermer le menu mobile quand on clique sur un lien de navigation
let liensMenu = menuNav.getElementsByTagName("a");
for (let i = 0; i < liensMenu.length; i++) {
    liensMenu[i].onclick = function () {
        menuNav.className = "menu-ferme";
    };
}

// 2. Validation du formulaire de réservation
let formReservation = document.getElementById("form-reservation");
let inputNom = document.getElementById("nom-client");
let inputDate = document.getElementById("date-reservation");
let inputPersonnes = document.getElementById("nb-personnes");
let messageReservation = document.getElementById("message-reservation");

formReservation.onsubmit = function (event) {
    event.preventDefault();

    let nom = inputNom.value.trim();
    let date = inputDate.value;
    let nbPersonnes = parseInt(inputPersonnes.value);

    // Vérification du nom
    if (nom == "" || nom.length < 3) {
        messageReservation.className = "message-retour erreur";
        messageReservation.textContent = "Erreur : veuillez saisir un nom valide (au moins 3 caractères).";
        return;
    }

    // Vérification de la date
    if (date == "") {
        messageReservation.className = "message-retour erreur";
        messageReservation.textContent = "Erreur : veuillez choisir une date de réservation.";
        return;
    }

    // Vérification du nombre de personnes
    if (isNaN(nbPersonnes) || nbPersonnes < 1 || nbPersonnes > 20) {
        messageReservation.className = "message-retour erreur";
        messageReservation.textContent = "Erreur : le nombre de personnes doit être compris entre 1 et 20.";
        return;
    }

    // Confirmation si tous les champs sont valides
    messageReservation.className = "message-retour succes";
    messageReservation.textContent = "Merci " + nom + " ! Votre table pour " + nbPersonnes + " personne(s) le " + date + " est réservée.";
    formReservation.reset();
};