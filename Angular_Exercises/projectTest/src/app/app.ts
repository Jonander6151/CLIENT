import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyFirst } from './components/my-first/my-first';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MyFirst],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projectTest');
}
