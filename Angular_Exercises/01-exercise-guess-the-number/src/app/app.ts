import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterSection } from './components/counter-section/counter-section';
import { GuessSection } from './components/guess-section/guess-section';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CounterSection, GuessSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('01-exercise-guess-the-number');
}
