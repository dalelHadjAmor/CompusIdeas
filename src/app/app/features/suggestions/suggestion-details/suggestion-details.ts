import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface SuggestionItem {
  id: number;
  title: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-suggestion-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-details.html',
  styleUrl: './suggestion-details.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestionId!: number;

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

  selectedSuggestion?: SuggestionItem;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.suggestionId = Number(this.route.snapshot.paramMap.get('id'));
    this.selectedSuggestion = this.suggestions.find(
      s => s.id === this.suggestionId
    );
  }
}