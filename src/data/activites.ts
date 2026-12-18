export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    lieu: "Salle informatique 1",
    description: "Découverte de React Native et Expo pour créer une application mobile.",
    capacite: 12,
    inscrits: 9,
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    lieu: "Salle informatique 2",
    description: "Bases de Git : commits, branches et travail en équipe.",
    capacite: 18,
    inscrits: 18,
  },
  {
    id: "a3",
    titre: "Conférence IA",
    categorie: "conference",
    lieu: "Amphithéâtre",
    description: "Présentation des applications actuelles de l'intelligence artificielle.",
    capacite: 60,
    inscrits: 45,
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    lieu: "Laboratoire FSA",
    description: "Visite guidée des laboratoires de la faculté.",
    capacite: 15,
    inscrits: 12,
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    lieu: "Salle de projet",
    description: "Principes de conception d'interfaces mobiles ergonomiques.",
    capacite: 20,
    inscrits: 11,
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    lieu: "Hall principal",
    description: "Rencontre entre étudiants et entreprises pour les stages.",
    capacite: 80,
    inscrits: 70,
  },
];