import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Suggestion } from '../../../../models/suggestion';
import { SuggestionStoreService } from '../suggestion-store.service';

@Component({
  selector: 'app-suggestion-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-details.html',
  styleUrl: './suggestion-details.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestionId!: number;
  selectedSuggestion?: Suggestion;

  constructor(
    private route: ActivatedRoute,
    private suggestionStore: SuggestionStoreService
  ) {}

  ngOnInit(): void {
    this.suggestionId = Number(this.route.snapshot.paramMap.get('id'));
    this.selectedSuggestion = this.suggestionStore.getById(this.suggestionId);
  }
}