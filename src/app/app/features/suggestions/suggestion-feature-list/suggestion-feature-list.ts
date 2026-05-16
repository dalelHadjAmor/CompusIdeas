import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Suggestion } from '../../../../models/suggestion';
import { SuggestionStoreService } from '../suggestion-store.service';

@Component({
  selector: 'app-suggestion-feature-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-feature-list.html',
  styleUrl: './suggestion-feature-list.css'
})
export class SuggestionFeatureListComponent {
  suggestions: Suggestion[] = [];

  constructor(private suggestionStore: SuggestionStoreService) {
    this.suggestions = this.suggestionStore.getAll();
  }
}