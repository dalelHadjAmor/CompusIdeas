import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listsuggestion.html',
  styleUrl: './listsuggestion.css'
})
export class ListSuggestionComponent {
  searchTerm: string = '';

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 12
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: "Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.",
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 3
    }
  ];

  favorites: Suggestion[] = [];

  likeSuggestion(suggestion: Suggestion): void {
    if (suggestion.status !== 'refusee') {
      suggestion.nbLikes++;
    }
  }

  addToFavorites(suggestion: Suggestion): void {
    const existe = this.favorites.some(f => f.id === suggestion.id);

    if (suggestion.status !== 'refusee' && !existe) {
      this.favorites.push(suggestion);
    }
  }

  isFavorite(suggestion: Suggestion): boolean {
    return this.favorites.some(f => f.id === suggestion.id);
  }

  get filteredSuggestions(): Suggestion[] {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      return this.suggestions;
    }

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'acceptee':
        return 'ACCEPTÉE';
      case 'refusee':
        return 'REFUSÉE';
      case 'en_attente':
        return 'EN ATTENTE';
      default:
        return status;
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'acceptee':
        return 'status-badge accepted';
      case 'refusee':
        return 'status-badge refused';
      case 'en_attente':
        return 'status-badge pending';
      default:
        return 'status-badge';
    }
  }
}