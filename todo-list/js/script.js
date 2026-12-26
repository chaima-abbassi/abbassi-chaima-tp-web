// Récupération des éléments HTML par leur id
let formTache = document.getElementById("form-tache");
let inputTache = document.getElementById("input-tache");
let messageErreur = document.getElementById("message-erreur");
let listeTaches = document.getElementById("liste-taches");
let compteurTaches = document.getElementById("compteur-taches");

let btnToutes = document.getElementById("filtre-toutes");
let btnActives = document.getElementById("filtre-actives");
let btnTerminees = document.getElementById("filtre-terminees");

// Chargement des tâches depuis le localStorage (ou tableau vide au début)
let taches = [];
let donneesSauvegardees = localStorage.getItem("mesTaches");
if (donneesSauvegardees != null) {
    taches = JSON.parse(donneesSauvegardees);
}

let filtreActuel = "toutes";

// 1. Enregistrer le tableau des tâches dans le navigateur (localStorage)
function sauvegarderTaches() {
    localStorage.setItem("mesTaches", JSON.stringify(taches));
}

// 2. Compter et afficher le nombre de tâches non terminées
function mettreAJourCompteur() {
    let restantes = 0;

    for (let i = 0; i < taches.length; i++) {
        if (taches[i].terminee == false) {
            restantes++;
        }
    }

    if (restantes <= 1) {
        compteurTaches.textContent = restantes + " tâche restante";
    } else {
        compteurTaches.textContent = restantes + " tâches restantes";
    }
}

// 3. Afficher la liste des tâches à l'écran
function afficherTaches() {
    // Vider la liste HTML avant de la reconstruire
    listeTaches.innerHTML = "";

    for (let i = 0; i < taches.length; i++) {
        let tache = taches[i];

        // Vérifier le filtre actif
        if (filtreActuel == "actives" && tache.terminee == true) {
            continue;
        }
        if (filtreActuel == "terminees" && tache.terminee == false) {
            continue;
        }

        // Création de l'élément <li>
        let li = document.createElement("li");
        li.className = "tache-item";

        // Partie gauche : case à cocher + texte de la tâche
        let divGauche = document.createElement("div");
        divGauche.className = "tache-gauche";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.onclick = function () {
            basculerEtatTache(i);
        };

        let spanTexte = document.createElement("span");
        spanTexte.textContent = tache.texte;
        spanTexte.className = "tache-texte";
        if (tache.terminee == true) {
            spanTexte.className = "tache-texte terminee";
        }

        divGauche.appendChild(checkbox);
        divGauche.appendChild(spanTexte);

        // Partie droite : boutons Modifier et Supprimer
        let divActions = document.createElement("div");
        divActions.className = "tache-actions";

        let btnModifier = document.createElement("button");
        btnModifier.type = "button";
        btnModifier.textContent = "Modifier";
        btnModifier.className = "btn-modifier";
        btnModifier.onclick = function () {
            modifierTache(i);
        };

        let btnSupprimer = document.createElement("button");
        btnSupprimer.type = "button";
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.className = "btn-supprimer";
        btnSupprimer.onclick = function () {
            supprimerTache(i);
        };

        divActions.appendChild(btnModifier);
        divActions.appendChild(btnSupprimer);

        li.appendChild(divGauche);
        li.appendChild(divActions);
        listeTaches.appendChild(li);
    }

    mettreAJourCompteur();
}

// 4. Ajouter une tâche lors de l'envoi du formulaire (clic ou touche Entrée)
formTache.onsubmit = function (event) {
    event.preventDefault(); // Empêche le rechargement de la page

    let texte = inputTache.value.trim();

    if (texte == "") {
        messageErreur.textContent = "Veuillez saisir une tâche avant d'ajouter.";
        return;
    }

    messageErreur.textContent = "";

    // Création d'un objet tâche et ajout à la fin du tableau avec push()
    let nouvelleTache = {
        texte: texte,
        terminee: false
    };

    taches.push(nouvelleTache);
    sauvegarderTaches();
    afficherTaches();

    inputTache.value = "";
    inputTache.focus();
};

// 5. Cocher ou décocher une tâche à la position (index)
function basculerEtatTache(index) {
    if (taches[index].terminee == true) {
        taches[index].terminee = false;
    } else {
        taches[index].terminee = true;
    }

    sauvegarderTaches();
    afficherTaches();
}

// 6. Modifier le texte d'une tâche avec la boîte de dialogue prompt()
function modifierTache(index) {
    let nouveauTexte = prompt("Modifier la tâche :", taches[index].texte);

    if (nouveauTexte != null && nouveauTexte.trim() != "") {
        taches[index].texte = nouveauTexte.trim();
        sauvegarderTaches();
        afficherTaches();
    }
}

// 7. Supprimer 1 élément à la position (index) avec splice()
function supprimerTache(index) {
    taches.splice(index, 1);
    sauvegarderTaches();
    afficherTaches();
}

// 8. Gestion des boutons de filtre
function changerFiltre(nouveauFiltre, boutonClique) {
    filtreActuel = nouveauFiltre;

    btnToutes.className = "btn-filtre";
    btnActives.className = "btn-filtre";
    btnTerminees.className = "btn-filtre";

    boutonClique.className = "btn-filtre actif";
    afficherTaches();
}

btnToutes.onclick = function () {
    changerFiltre("toutes", btnToutes);
};

btnActives.onclick = function () {
    changerFiltre("actives", btnActives);
};

btnTerminees.onclick = function () {
    changerFiltre("terminees", btnTerminees);
};

// Affichage initial au chargement de la page
afficherTaches();