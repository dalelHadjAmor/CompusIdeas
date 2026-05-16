import { Routes } from '@angular/router';
import { SuggestionsShellComponent } from './suggestions-shell/suggestions-shell';
import { SuggestionFeatureListComponent } from './suggestion-feature-list/suggestion-feature-list';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form';

export const SUGGESTIONS_ROUTES: Routes = [
  {
    path: '',
    component: SuggestionsShellComponent,
    children: [
      { path: '', component: SuggestionFeatureListComponent },
      { path: 'new', component: SuggestionFormComponent },
      { path: ':id', component: SuggestionDetailsComponent }
    ]
  }
];