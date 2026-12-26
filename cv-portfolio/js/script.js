// 1. Interaction 1 : Basculer entre le mode clair et le mode sombre
let btnTheme = document.getElementById("btn-theme");

btnTheme.onclick = function () {
    if (document.body.className == "mode-sombre") {
        document.body.className = "";
        btnTheme.textContent = "Mode Sombre";
    } else {
        document.body.className = "mode-sombre";
        btnTheme.textContent = "Mode Clair";
    }
};

// 2. Interaction 2 : Bouton "Retour en haut" lors du défilement de la page
let btnHaut = document.getElementById("btn-haut");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200 || document.body.scrollTop > 200) {
        btnHaut.style.display = "block";
    } else {
        btnHaut.style.display = "none";
    }
};

btnHaut.onclick = function () {
    window.scrollTo(0, 0);
};

// 3. Validation du formulaire de contact
let formContact = document.getElementById("form-contact");
let inputNom = document.getElementById("contact-nom");
let inputEmail = document.getElementById("contact-email");
let inputMessage = document.getElementById("contact-message");
let retourContact = document.getElementById("retour-contact");

formContact.onsubmit = function (event) {
    event.preventDefault();

    let nom = inputNom.value.trim();
    let email = inputEmail.value.trim();
    let message = inputMessage.value.trim();

    if (nom == "" || nom.length < 3) {
        retourContact.className = "message-retour erreur";
        retourContact.textContent = "Erreur : veuillez saisir un nom valide (au moins 3 caractères).";
        return;
    }

    if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        retourContact.className = "message-retour erreur";
        retourContact.textContent = "Erreur : veuillez saisir une adresse e-mail valide.";
        return;
    }

    if (message == "" || message.length < 10) {
        retourContact.className = "message-retour erreur";
        retourContact.textContent = "Erreur : votre message doit contenir au moins 10 caractères.";
        return;
    }

    retourContact.className = "message-retour succes";
    retourContact.textContent = "Merci " + nom + " ! Votre message a bien été envoyé.";
    formContact.reset();
};