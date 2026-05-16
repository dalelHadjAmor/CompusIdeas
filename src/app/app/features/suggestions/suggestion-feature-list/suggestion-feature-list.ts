import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface SuggestionItem {
  id: number;
  title: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-suggestion-feature-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-feature-list.html',
  styleUrl: './suggestion-feature-list.css'
})
export class SuggestionFeatureListComponent {
  suggestions: SuggestionItem[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      category: 'Événements',
      description: "Renforcer les liens entre les membres de l'équipe."
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      category: 'Technologie',
      description: 'Ajouter une confirmation automatique.'
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      category: 'Ressources Humaines',
      description: 'Valoriser les efforts des employés.'
    }
  ];
}
