import { EventItem } from '../models/event';

const e = (id: number, title: string, category: string, date: string, place: string, price: number, image: string, description: string): EventItem =>
  ({ id, title, category, date, place, price, imageUrl: `assets/${image}.svg`, description });

export const EVENTS: EventItem[] = [
  e(1, 'Atelier TypeScript', 'Atelier', '2027-01-15', 'Campus', 0, 'typescript', 'Découverte de TypeScript.'),
  e(2, 'Conférence IA', 'Conférence', '2027-01-22', 'Amphithéâtre A', 10, 'ia', "Les usages de l'intelligence artificielle."),
  e(3, 'Tournoi de football', 'Sport', '2027-02-05', 'Stade universitaire', 5, 'football', 'Tournoi amical entre les clubs.'),
  e(4, 'Soirée networking', 'Rencontre', '2027-02-12', 'Foyer', 0, 'networking', 'Rencontre entre étudiants et professionnels.'),
  e(5, 'Hackathon', 'Compétition', '2027-03-06', 'Laboratoire 3', 15, 'hackathon', 'Créer un prototype en équipe.'),
  e(6, 'Atelier Git', 'Atelier', '2027-03-19', 'Salle B12', 0, 'git', 'Apprendre les bases de Git.'),
];
