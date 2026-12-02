import { Component, signal } from '@angular/core';
import { Component1 } from './components/component1/component1';

@Component({
  selector: 'app-root',
  imports: [Component1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aplicComponentes');
}
