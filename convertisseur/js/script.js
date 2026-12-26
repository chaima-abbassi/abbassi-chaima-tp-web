// Récupération des éléments du formulaire par leur id
let formConvertisseur = document.getElementById("form-convertisseur");
let inputMontant = document.getElementById("montant");
let selectDepart = document.getElementById("devise-depart");
let selectArrivee = document.getElementById("devise-arrivee");
let btnInverser = document.getElementById("btn-inverser");
let messageErreur = document.getElementById("message-erreur");
let affichageResultat = document.getElementById("resultat");

// Objet JavaScript contenant les taux par rapport à 1 TND (Dinar Tunisien)
let tauxVersTND = {
    TND: 1,
    EUR: 3.35,
    USD: 3.10,
    GBP: 3.95
};

// Fonction principale de conversion
function convertir() {
    let texteSaisi = inputMontant.value.trim();

    // Vérification si le champ est vide
    if (texteSaisi == "") {
        messageErreur.textContent = "Veuillez saisir un montant à convertir.";
        affichageResultat.textContent = "---";
        return;
    }

    // Conversion en nombre réel avec parseFloat() (vu dans le cours JS)
    let montant = parseFloat(texteSaisi);

    // Vérification si la saisie est non numérique ou négative avec isNaN()
    if (isNaN(montant) || montant < 0) {
        messageErreur.textContent = "Erreur : veuillez entrer un nombre valide et positif.";
        affichageResultat.textContent = "---";
        return;
    }

    // Effacer l'erreur si tout est valide
    messageErreur.textContent = "";

    let deviseDepart = selectDepart.value;
    let deviseArrivee = selectArrivee.value;

    // Étape 1 : convertir le montant en TND
    let montantEnTND = montant * tauxVersTND[deviseDepart];

    // Étape 2 : convertir du TND vers la devise d'arrivée
    let resultatFinal = montantEnTND / tauxVersTND[deviseArrivee];

    // Affichage du résultat arrondi à 2 chiffres après la virgule avec toFixed(2)
    affichageResultat.textContent = resultatFinal.toFixed(2) + " " + deviseArrivee;
}

// 1. Conversion lors de l'envoi du formulaire (bouton Convertir ou touche Entrée)
formConvertisseur.onsubmit = function (event) {
    event.preventDefault();
    convertir();
};

// 2. Conversion dynamique dès que l'utilisateur change de devise ou tape un chiffre
selectDepart.onchange = function () {
    if (inputMontant.value.trim() != "") {
        convertir();
    }
};

selectArrivee.onchange = function () {
    if (inputMontant.value.trim() != "") {
        convertir();
    }
};

inputMontant.onkeyup = function () {
    if (inputMontant.value.trim() != "") {
        convertir();
    }
};

// 3. Bouton pour inverser les deux devises sélectionnées
btnInverser.onclick = function () {
    let temp = selectDepart.value;
    selectDepart.value = selectArrivee.value;
    selectArrivee.value = temp;

    if (inputMontant.value.trim() != "") {
        convertir();
    }
};