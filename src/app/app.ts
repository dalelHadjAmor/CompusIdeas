import { Component } from '@angular/core';
import { HeaderComponent } from './core/header/header';
import { FooterComponent } from './core/footer/footer';
import { ListSuggestionComponent } from './core/listsuggestion/listsuggestion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, ListSuggestionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
