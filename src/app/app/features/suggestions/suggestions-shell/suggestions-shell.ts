import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-suggestions-shell',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './suggestions-shell.html',
  styleUrl: './suggestions-shell.css'
})
export class SuggestionsShellComponent {}
