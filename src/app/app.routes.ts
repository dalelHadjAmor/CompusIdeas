import { Routes } from '@angular/router';
import { HomeComponent } from './app/core/home/home';
import { NotFoundComponent } from './app/core/notfound/notfound';
import { ListSuggestionComponent } from './core/listsuggestion/listsuggestion';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'listSuggestion', component: ListSuggestionComponent },

  {
    path: 'suggestions',
    loadChildren: () =>
      import('./app/features/suggestions/suggestions.routes').then(
        m => m.SUGGESTIONS_ROUTES
      )
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./app/features/users/users-home/users.routes').then(
        m => m.USERS_ROUTES
      )
  },

  { path: '**', component: NotFoundComponent }
];