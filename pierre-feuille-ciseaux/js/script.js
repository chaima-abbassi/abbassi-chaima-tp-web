// Sélection des éléments HTML
const scoreJoueurSpan = document.getElementById("score-joueur");
const scorePcSpan = document.getElementById("score-pc");
const detailsChoix = document.getElementById("details-choix");
const messageResultat = document.getElementById("message-resultat");

const btnPierre = document.getElementById("btn-pierre");
const btnFeuille = document.getElementById("btn-feuille");
const btnCiseaux = document.getElementById("btn-ciseaux");
const btnReset = document.getElementById("btn-reset");

// Variables pour les scores
let scoreJoueur = 0;
let scorePc = 0;

// Tableau des choix possibles pour l'ordinateur
const choixPossibles = ["pierre", "feuille", "ciseaux"];

// Fonction principale du jeu
function jouer(choixJoueur) {
    // Choix aléatoire de l'ordinateur (indice 0, 1 ou 2)
    const indexAleatoire = Math.floor(Math.random() * choixPossibles.length);
    const choixPc = choixPossibles[indexAleatoire];

    detailsChoix.textContent = "Vous : " + choixJoueur + " | Ordinateur : " + choixPc;

    // Vérification du gagnant
    if (choixJoueur === choixPc) {
        messageResultat.textContent = "Égalité !";
        messageResultat.className = "egalite";
    } else if (
        (choixJoueur === "pierre" && choixPc === "ciseaux") ||
        (choixJoueur === "feuille" && choixPc === "pierre") ||
        (choixJoueur === "ciseaux" && choixPc === "feuille")
    ) {
        scoreJoueur++;
        scoreJoueurSpan.textContent = scoreJoueur;
        messageResultat.textContent = "Gagné !";
        messageResultat.className = "gagne";
    } else {
        scorePc++;
        scorePcSpan.textContent = scorePc;
        messageResultat.textContent = "Perdu !";
        messageResultat.className = "perdu";
    }
}

// Événements au clic sur les boutons
btnPierre.addEventListener("click", function () {
    jouer("pierre");
});

btnFeuille.addEventListener("click", function () {
    jouer("feuille");
});

btnCiseaux.addEventListener("click", function () {
    jouer("ciseaux");
});

// Réinitialiser le jeu
btnReset.addEventListener("click", function () {
    scoreJoueur = 0;
    scorePc = 0;
    scoreJoueurSpan.textContent = 0;
    scorePcSpan.textContent = 0;
    detailsChoix.textContent = "Cliquez sur un bouton pour commencer.";
    messageResultat.textContent = "";
    messageResultat.className = "";
});