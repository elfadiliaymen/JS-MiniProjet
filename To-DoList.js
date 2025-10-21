const prompt = require("prompt-sync")();

const taches = [
  { id: 1, description: "Apprendre JavaScript", isDone: false },
  { id: 2, description: "Apprendre react", isDone: false },
  { id: 3, description: "Apprendre python", isDone: false },
];

function afficher(listtaches) {
  console.log("\n========= Liste des tâches =========");
  for (let i = 0; i < listtaches.length; i++) {
    console.log(
      `${i + 1} : ${taches[i].description} , statut  : ${
        taches[i].isDone == true ? "Terminée" : "En attente"
      }`
    );
  }
}

function ajouter() {
  let tdescription = prompt("Entrez la description de la tâche: ");
  let newTache = {
    id: taches.length + 1,
    description: tdescription,
    isDone: false,
  };
  if (tdescription) {
    taches.push(newTache);
  }
  console.log("Tâche ajoutée avec succès !");
}

function rechercher() {
  let titre = prompt("entrez un titre  : ");
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].description.includes(titre)) {
      console.log(
        `La Tache : ${taches[i].description} , statut  : ${
          taches[i].isDone == true ? "Terminée" : "En attente"
        }`
      );
      return;
    } else {
      console.log("la tache pas trouver");
    }
  }
}

function modifier() {
  let idDoner = Number(prompt("Entrez l'ID de la tâche à modifier :"));

  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id == idDoner) {
      console.log(
        `La tâche à modifier : ${taches[i].description} , statut  : ${
          taches[i].isDone == true ? "Terminée" : "En attente"
        }`
      );
    }
  }

  let des = prompt("entrez une nouvelle description  : ");

  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id == idDoner) {
      taches[i].description = des;
    }
  }
  console.log("Tâche modifiée  !");
}

function supprimer() {
  let idDoner = Number(prompt("entrez id de la tâche à supprimer  : "));

  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id == idDoner) {
      taches.splice(i, 1);
    }
  }
  console.log(" Tâche supprimée  !");
}

function changerstatut() {
  let idD = prompt("Entrez l'ID à changer : ");
  for (let i = 1; i < taches.length; i++) {
    if (taches[i].id == idD) {
      if (taches[i].isDone == false) {
        taches[i].isDone = true;
      } else {
        taches[i].isDone = false;
      }
    }
  }
  console.log("statut a changee !");
}

function termine() {
  console.log("==========< Tâches terminées >==========");
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].isDone == true) {
      console.log(`${i + 1} : ${taches[i].description} `);
    }
  }
}

function enattente() {
  console.log(" ============< les taches en attente >============ : ");
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].isDone == false) {
      console.log(`${i + 1} : ${taches[i].description} `);
    }
  }
}

let app = true;

while (app == true) {
  console.log(`============< To-Do List >============
<<<<< 1. Afficher les tâches. >>>>>>
<<<<< 2. Ajouter une tâche. >>>>>>
<<<<< 3. Rechercher une tâche. >>>>>>
<<<<< 4. Modifier une tâche. >>>>>>
<<<<< 5. Supprimer une tâche. >>>>>>
<<<<< 6. Marquer une tâche comme terminée. >>>>>>
<<<<< 7. Afficher tâches terminées / en attente. >>>>>>
<<<<< 8. Afficher tâches en attente. >>>>>>
<<<<< 0. Quitter. >>>>>>`);
  let choix = Number(prompt("Choisissez une option :"));

  switch (choix) {
    case 1:
      afficher(taches);
      break;

    case 2:
      ajouter();
      break;

    case 3:
      rechercher();
      break;

    case 4:
      modifier();
      break;

    case 5:
      supprimer();
      break;

    case 6:
      changerstatut();
      break;

    case 7:
      termine();
      break;

    case 8:
      enattente();
      break;

    case 0:
      app = false;
      break;

    default:
      console.log("entrez un nombre de 1 a 8");
      break;
  }
}
