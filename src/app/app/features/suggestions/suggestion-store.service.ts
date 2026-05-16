import { Injectable } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionStoreService {
  private suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Activités et événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 12
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: "Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.",
      category: 'Technologie et services numériques',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Communication interne',
      date: new Date('2025-01-25'),
      status: 'en attente',
      nbLikes: 0
    }
  ];

  getAll(): Suggestion[] {
    return this.suggestions;
  }

  getById(id: number): Suggestion | undefined {
    return this.suggestions.find(s => s.id === id);
  }

  addSuggestion(newSuggestion: Omit<Suggestion, 'id'>): void {
    const nextId =
      this.suggestions.length > 0
        ? Math.max(...this.suggestions.map(s => s.id)) + 1
        : 1;

    const suggestion: Suggestion = {
      id: nextId,
      ...newSuggestion
    };

    this.suggestions.push(suggestion);
  }
}